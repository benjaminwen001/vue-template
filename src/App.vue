<script setup lang="ts">
import { IonApp } from "@ionic/vue";
import { onMounted } from "vue";

onMounted(() => {
  // Set default theme
  document.documentElement.setAttribute("data-theme", "light");
});
</script>

<template>
  <ion-app>
    <router-view />
  </ion-app>
</template>

<style scoped></style>
