<script setup lang="ts">
import { IonPage, IonContent, IonGrid, IonRow, IonCol } from "@ionic/vue";
import LayoutHeader from "./LayoutHeader.vue";
</script>

<template>
  <ion-page>
    <LayoutHeader />
    <ion-content>
      <ion-grid class="full-height-grid">
        <ion-row class="full-height-row">
          <!-- 4 等份欄位，常用於 Dashboard 資料展示 -->
          <ion-col size="12" size-md="6" size-lg="3"><slot name="col1" /></ion-col>
          <ion-col size="12" size-md="6" size-lg="3"><slot name="col2" /></ion-col>
          <ion-col size="12" size-md="6" size-lg="3"><slot name="col3" /></ion-col>
          <ion-col size="12" size-md="6" size-lg="3"><slot name="col4" /></ion-col>
        </ion-row>
      </ion-grid>
    </ion-content>
  </ion-page>
</template>

<style scoped>
.full-height-grid {
  height: 100%;
  padding: 0;
}
.full-height-row {
  height: 100%;
}
</style>
