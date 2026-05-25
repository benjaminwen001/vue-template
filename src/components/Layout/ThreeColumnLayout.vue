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
          <ion-col size="12" size-md="3" class="side-col">
            <slot name="left" />
          </ion-col>
          
          <ion-col size="12" size-md="6" class="main-col">
            <slot />
          </ion-col>
          
          <ion-col size="12" size-md="3" class="side-col">
            <slot name="right" />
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
.side-col {
  border-right: 1px solid var(--ion-color-step-150, #e0e0e0);
  border-left: 1px solid var(--ion-color-step-150, #e0e0e0);
  overflow-y: auto;
}
.main-col {
  overflow-y: auto;
}
</style>
