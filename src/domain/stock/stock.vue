<script setup>
import { useQuery } from "@tanstack/vue-query";
import { computed, onMounted, ref } from "vue";
import { axios } from "axios";

const stockNo = ref("2330"); // 台積電
const date = ref("20250101"); // 查詢日期 (YYYYMMDD)
const list = ref([]);

const computedURL = computed(
  () =>
    `https://www.twse.com.tw/exchangeReport/STOCK_DAY?response=json&date=${date.value}&stockNo=${stockNo.value}`,
);

// const { isPending, isFetching, isError, data, error } = useQuery({
//   queryKey: ["stock"],
//   queryFn: fetchAPi,
// });

onMounted(async () => await fetchAPi());

const fetchAPi = async function () {
  const data = await axios.get(computedURL.value);
  list.value = data;
};
</script>

<template>
  <pre>{{ list }}</pre>
</template>
