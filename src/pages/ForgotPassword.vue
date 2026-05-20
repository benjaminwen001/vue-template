<script setup lang="ts">
import {
  IonPage,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonItem,
  IonInput,
  IonButton,
} from "@ionic/vue";
import { useRouter } from "vue-router";
import { ref } from "vue";

const router = useRouter();
const email = ref("");

const handleReset = () => {
  // In a real app, send reset link.
  alert("Reset link sent to " + email.value);
  router.push("/login");
};

const goToLogin = () => {
  router.push("/login");
};
</script>

<template>
  <ion-page>
    <ion-content class="forgot-content">
      <div class="center-container">
        <ion-card class="auth-card">
          <ion-cardHeader>
            <ion-cardTitle class="text-center">Forgot Password</ion-cardTitle>
          </ion-cardHeader>
          <ion-cardContent>
            <p class="instruction-text">
              Enter your email address to receive a password reset link.
            </p>
            <div class="form-group">
              <ion-item class="custom-item">
                <ion-input
                  label="Email"
                  label-placement="floating"
                  type="email"
                  v-model="email"
                  placeholder="Enter your email"
                ></ion-input>
              </ion-item>
            </div>

            <ion-button expand="block" @click="handleReset" class="reset-btn">
              Send Reset Link
            </ion-button>
            <div class="links">
              <a href="#" @click.prevent="goToLogin" class="login-link"
                >Back to Login</a
              >
            </div>
          </ion-cardContent>
        </ion-card>
      </div>
    </ion-content>
  </ion-page>
</template>

<style scoped lang="scss">
.forgot-content {
  @include use-theme {
    --background: #{t(bg-color)};
  }
}

.center-container {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
}

.auth-card {
  width: 100%;
  max-width: 400px;

  @include use-theme {
    background: t(bg-color);
    border: 1px solid t(border-color);
  }
}

.text-center {
  text-align: center;
  @include use-theme {
    color: t(text-color);
  }
}

.instruction-text {
  text-align: center;
  margin-bottom: 1.5rem;
  font-size: 0.95rem;

  @include use-theme {
    color: t(text-color);
    opacity: 0.8;
  }
}

.form-group {
  margin-bottom: 2rem;
}

.custom-item {
  --background: transparent;
  @include use-theme {
    --color: #{t(text-color)};
  }
}

.reset-btn {
  margin-top: 1rem;
  @include use-theme {
    --background: #{t(primary-color)};
  }
}

.links {
  text-align: center;
  margin-top: 1.5rem;
}

.login-link {
  text-decoration: none;
  font-size: 0.9rem;

  @include use-theme {
    color: t(primary-color);
  }

  &:hover {
    text-decoration: underline;
  }
}
</style>
