<script setup lang="ts">
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonButton,
} from "@ionic/vue";
import { useRouter } from "vue-router";

const router = useRouter();

const logout = () => {
  router.push("/login");
};
</script>

<template>
  <ion-page>
    <ion-header>
      <ion-toolbar class="layout-toolbar">
        <ion-title class="title">My ERP System</ion-title>
        <ion-buttons slot="end">
          <ion-button @click="logout" class="logout-btn">Logout</ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content>
      <!-- This renders the children routes (e.g. Home) -->
      <router-view />
    </ion-content>
  </ion-page>
</template>

<style scoped lang="scss">
.title {
  padding: 10px;
}
.layout-toolbar {
  @include use-theme {
    --background: #{t(bg-color)};
    --color: #{t(text-color)};
    border-bottom: 1px solid t(border-color);
  }
}

.logout-btn {
  @include use-theme {
    --color: #{t(primary-color)};
  }
}
</style>
