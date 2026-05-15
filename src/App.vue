<script setup lang="ts">
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
} from "@ionic/vue";
import {
  ref,
  onBeforeMount,
  onMounted,
  onBeforeUpdate,
  onUpdated,
  onBeforeUnmount,
  onUnmounted,
} from "vue";

// --- 創建階段 (Creation) ---
console.log("1. [Setup] 元件實例被創建，資料初始化");

const count = ref(0);

// --- 掛載階段 (Mounting) ---
onBeforeMount(() => {
  console.log("2. [onBeforeMount] 準備掛載，這時畫面上還沒有這個元件的 HTML");
});

onMounted(() => {
  console.log("3. [onMounted] 掛載完成！元件已經出現在網頁上了");
});

// --- 更新階段 (Updating) ---
onBeforeUpdate(() => {
  console.log("4. [onBeforeUpdate] 資料改變了，但畫面還沒更新");
});

onUpdated(() => {
  console.log("5. [onUpdated] 畫面已經同步更新完成");
});

// --- 卸載階段 (Unmounting) ---
onBeforeUnmount(() => {
  console.log("6. [onBeforeUnmount] 元件即將被銷毀");
});

onUnmounted(() => {
  console.log(
    "7. [onUnmounted] 元件已經徹底銷毀，記得清掉 setInterval 等資源！",
  );
});

class ModalController {
  // 使用 ref 確保狀態在類別內部也是響應式的
  public isOpen = ref(false);
  public data = ref<any>(null); // 可選：存儲傳遞給彈窗的資料

  constructor(initialState = false) {
    this.isOpen.value = initialState;
  }

  open(payload?: any) {
    this.data.value = payload;
    this.isOpen.value = true;
  }

  close() {
    this.isOpen.value = false;
    this.data.value = null;
  }

  toggle() {
    this.isOpen.value = !this.isOpen.value;
  }
}

const test = ref({
  first: new ModalController(),
  second: new ModalController(),
  three: new ModalController(),
});
</script>

<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-title>Home</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Home</ion-title>
        </ion-toolbar>
      </ion-header>
      <div id="container">
        <!-- <div class="demo-box">
          <h3>這是一個測試的元件</h3>
          <p>目前的數字是：{{ count }}</p>
          <button @click="count++">增加數字 (觸發更新)</button>
        </div> -->
      </div>
    </ion-content>
  </ion-page>
</template>

<style scoped>
#container {
  text-align: center;

  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
}

#container strong {
  font-size: 20px;
  line-height: 26px;
}

#container p {
  font-size: 16px;
  line-height: 22px;

  color: #8c8c8c;

  margin: 0;
}

#container a {
  text-decoration: none;
}
</style>
