<script setup lang="ts">
import { useEventBus } from "@/composables/useEventBus";
import {
  IonPage,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
} from "@ionic/vue";
import { ref } from "vue";

const currentTheme = ref("light");
const toggleTheme = () => {
  currentTheme.value = currentTheme.value === "light" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", currentTheme.value);
};
// ====================
const { emit } = useEventBus();

const test1 = {
  type: "secondary",
  title: "社群互動",
  body: "艾力克斯 剛剛對您的貼文按了讚。",
  image: "https://example.com/avatars/alex.jpg",
  useWebPush: true,
  duration: 3000,
};

// const notificationDemoHandler = () => {
//   emit("notification", test1);
// };
</script>

<template>
  <ion-page>
    <ion-content class="home-content">
      <div class="container">
        <ion-card class="dashboard-card">
          <ion-cardHeader>
            <ion-cardTitle class="card-title">Dashboard</ion-cardTitle>
          </ion-cardHeader>
          <ion-cardContent>
            <p class="card-text">Here is your main overview.</p>
            <button @click="toggleTheme" class="theme-btn">
              Toggle Theme (Current: {{ currentTheme }})
            </button>
            <!-- <button @click="notificationDemoHandler">測試提醒功能</button> -->
          </ion-cardContent>
        </ion-card>
        <!-- <Stock /> -->
      </div>
    </ion-content>
  </ion-page>
</template>

<style scoped lang="scss">
.home-content {
  @include use-theme {
    --background: #{t(bg-color)};
  }
}

.container {
  padding: 2rem;
}

.welcome-text {
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 2rem;

  @include use-theme {
    color: t(text-color);
  }
}

.dashboard-card {
  @include use-theme {
    background: t(bg-color);
    border: 1px solid t(border-color);
  }
}

.card-title {
  padding: 10px;
  @include use-theme {
    color: t(text-color);
  }
}

.card-text {
  margin-bottom: 1.5rem;
  @include use-theme {
    color: t(text-color);
  }
}

.theme-btn {
  padding: 0.5rem 1rem;
  border-radius: 4px;
  border: none;
  cursor: pointer;
  font-weight: 500;

  @include use-theme {
    background-color: t(primary-color);
    color: #fff;
  }

  &:hover {
    opacity: 0.9;
  }
}
</style>
