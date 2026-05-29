<script setup lang="ts">
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonButton,
  IonCol,
} from "@ionic/vue";

import { useRouter } from "vue-router";
import MenuBar from "./MenuBar.vue";

const router = useRouter();

const logout = () => {
  router.push("/login");
};
</script>

<template>
  <ion-page>
    <ion-header>
      <ion-toolbar class="layout-toolbar">
        <ion-title class="title">測試網頁內容</ion-title>
        <ion-buttons slot="end">
          <ion-button @click="logout">登出</ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>
    <ion-content>
      <ion-grid class="full-height-grid">
        <ion-row class="full-height-row">
          <!-- 左側邊欄：手機滿版，平板以上佔 3 格 -->
          <ion-col size="12" size-md="2" class="sidebar-col">
            <MenuBar />
          </ion-col>
          <!-- 主內容區：手機滿版，平板以上佔 9 格 -->
          <ion-col size="12" size-md="10" class="main-col">
            <router-view />
          </ion-col>
        </ion-row>
      </ion-grid>
    </ion-content>
  </ion-page>
</template>

<style scoped lang="scss">
.full-height-grid {
  height: 100%;
  padding: 0;
}
.full-height-row {
  height: 100%;
}

.theme > * {
  @include use-theme {
    --background: #{t(bg-color)};
    --color: #{t(text-color)};
  }
  background-color: var(--background);
  color: var(--color);
  border-bottom: t(border-color);
  border-right: 1px solid t(border-color);
}

.sidebar-col {
  border-right: 1px solid var(--ion-color-step-150, #e0e0e0);
  overflow-y: auto;
  @include use-theme {
    --background: #{t(bg-color)};
    --color: #{t(text-color)};
    border-bottom: 1px solid t(border-color);
    border-bottom: 1px solid t(border-color);
    background-color: var(--background);
    color: var(--color);
    border-bottom: t(border-color);
    border-right: 1px solid t(border-color);
  }
}
.main-col {
  overflow-y: auto;
}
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
