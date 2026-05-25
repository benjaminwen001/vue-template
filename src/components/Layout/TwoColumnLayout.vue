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
          <!-- 左側邊欄：手機滿版，平板以上佔 3 格 -->
          <ion-col size="12" size-md="3" class="sidebar-col">
            <slot name="left" />
          </ion-col>
          
          <!-- 主內容區：手機滿版，平板以上佔 9 格 -->
          <ion-col size="12" size-md="9" class="main-col">
            <slot />
          </ion-col>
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
.sidebar-col {
  border-right: 1px solid var(--ion-color-step-150, #e0e0e0);
  overflow-y: auto;
}
.main-col {
  overflow-y: auto;
}
</style>
