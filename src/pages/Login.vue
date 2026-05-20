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
} from '@ionic/vue';
import { useRouter } from 'vue-router';
import { ref } from 'vue';

const router = useRouter();
const username = ref('');
const password = ref('');

const handleLogin = () => {
  // In a real app, authenticate here.
  // We'll just redirect to home.
  router.push('/home');
};

const goToForgotPassword = () => {
  router.push('/forgot-password');
};
</script>

<template>
  <ion-page>
    <ion-content class="login-content">
      <div class="center-container">
        <ion-card class="auth-card">
          <ion-cardHeader>
            <ion-cardTitle class="text-center">System Login</ion-cardTitle>
          </ion-cardHeader>
          <ion-cardContent>
            <div class="form-group">
              <ion-item class="custom-item">
                <ion-input label="Username" label-placement="floating" v-model="username" placeholder="Enter username"></ion-input>
              </ion-item>
              <ion-item class="custom-item">
                <ion-input label="Password" label-placement="floating" type="password" v-model="password" placeholder="Enter password"></ion-input>
              </ion-item>
            </div>
            
            <ion-button expand="block" @click="handleLogin" class="login-btn">
              Login
            </ion-button>
            <div class="links">
              <a href="#" @click.prevent="goToForgotPassword" class="forgot-link">Forgot Password?</a>
            </div>
          </ion-cardContent>
        </ion-card>
      </div>
    </ion-content>
  </ion-page>
</template>

<style scoped lang="scss">
.login-content {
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

.form-group {
  margin-bottom: 2rem;
}

.custom-item {
  --background: transparent;
  @include use-theme {
    --color: #{t(text-color)};
  }
}

.login-btn {
  margin-top: 1rem;
  @include use-theme {
    --background: #{t(primary-color)};
  }
}

.links {
  text-align: center;
  margin-top: 1.5rem;
}

.forgot-link {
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
