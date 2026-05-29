<script setup>
import { IonItem, IonInput } from "@ionic/vue";
import { useQuery } from "@tanstack/vue-query";
import axios from "axios";
import { computed, nextTick, onUnmounted, ref, watch } from "vue";
import Chart from "chart.js/auto";
import moment from "moment";

const stockNo = ref("2330"); // 台積電
const date = ref("2025-01-01"); // 查詢日期 (YYYYMMDD)
// const list = ref([]);
const formatDate = computed(() => moment(date.value).format("YYYYMMDD"));

const computedURL = computed(
  () =>
    `https://www.twse.com.tw/exchangeReport/STOCK_DAY?response=json&date=${formatDate.value}&stockNo=${stockNo.value}`,
);

const fetchAPi = async function () {
  const res = await axios.get(computedURL.value);
  return res.data;
};

const { data, status } = useQuery({
  queryKey: ["stock", stockNo, date],
  queryFn: fetchAPi,
  select: normalizeData,
});

function normalizeData(rawData) {
  const fields = rawData.fields;
  const data = rawData.data || [];
  const transform = data.map((array) =>
    array.map((value, index) => {
      const obj = {
        id: crypto.randomUUID(),
        desc: fields[index],
        value: value,
      };
      return obj;
    }),
  );
  const chatrsData = {
    labels: data.map((row) => row[0]),
    datasets: [
      {
        label: "收盤價",
        data: data.map((row) => Number(row[6].replace(/,/g, ""))),
        borderColor: "#FF6384",
        backgroundColor: "#FFB1C1",
      },
    ],
  };
  return {
    table: transform,
    chart: chatrsData,
  };
}

// =圖表內容==========
const stockRef = ref(null);

// ==================
let charInstance;
watch(data, async (newData) => {
  await nextTick();
  if (!stockRef.value) return;
  if (charInstance) {
    charInstance = charInstance.destroy();
  }

  charInstance = new Chart(stockRef.value, {
    type: "bar",
    data: newData.chart,
  });
});

onUnmounted(() => {
  if (charInstance) {
    charInstance.destroy();
  }
});
</script>

<template>
  <ion-item>
    <ion-input v-model="stockNo" label="股票代號"></ion-input>
  </ion-item>
  <ion-item>
    <ion-input type="date" v-model="date" label="查詢日期"></ion-input>
  </ion-item>
  <span v-if="status === 'pending'">Loading...</span>
  <span v-else-if="status === 'error'">Error: {{ error.message }}</span>
  <template v-else>
    <div style="width: 800px">
      <canvas ref="stockRef"></canvas>
    </div>
  </template>
</template>
