<script setup lang="ts">
import { IonApp } from "@ionic/vue";
import { onMounted, ref } from "vue";
import { useEventBus } from "./composables/useEventBus";
import BaseNotification, {
  type NotificationItem,
} from "./components/UI/BaseNotification.vue";
import { sendWebPushNotification } from "./utils/browser.util";

const { on } = useEventBus();

const notifications = ref<NotificationItem[]>([]);

const removeNotification = (id: string) => {
  notifications.value = notifications.value.filter((n) => n.id !== id);
};

on("notification", async (data: any) => {
  const notification: NotificationItem = {
    id:
      data.id ||
      Date.now().toString() + Math.random().toString(36).substr(2, 5),
    type: data.type || "info",
    title: data.title,
    body: data.body,
    message: data.message,
    image: data.image,
    useWebPush: !!data.useWebPush,
    duration: data.duration || 5000,
  };

  notifications.value.push(notification);

  if (notification.duration && notification.duration > 0) {
    setTimeout(() => {
      removeNotification(notification.id);
    }, notification.duration);
  }

  if (notification.useWebPush) {
    await sendWebPushNotification(notification.title || "New Notification", {
      body: notification.body || notification.message,
      icon: notification.image,
    });
  }
});

onMounted(() => {
  // Set default theme
  document.documentElement.setAttribute("data-theme", "light");
});
</script>

<template>
  <ion-app>
    <router-view />
    <BaseNotification
      :notifications="notifications"
      @remove="removeNotification"
    />
  </ion-app>
</template>

<style scoped></style>
