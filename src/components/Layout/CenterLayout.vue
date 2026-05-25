<script setup lang="ts">
import { IonPage, IonContent, IonGrid, IonRow, IonCol } from "@ionic/vue";
</script>

<template>
  <ion-page>
    <ion-content>
      <ion-grid class="full-height-grid">
        <ion-row class="ion-align-items-center ion-justify-content-center full-height-row">
          <ion-col size="12" size-sm="8" size-md="6" size-lg="4">
            <!-- 預設插槽，用於放置置中表單 (例如 Login) -->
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
</style>
