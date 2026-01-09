<template>
  <div class="login-page">
    <div class="login-container">
      <div class="login-card">
        <div class="login-header">
          <h1 class="login-title">
            <span class="logo-icon">⚡</span>
            WorkflowHub
          </h1>
          <p class="login-subtitle">Sign in to manage your workflows</p>
        </div>

        <form @submit.prevent="handleLogin" class="login-form">
          <Input
            v-model="credentials.email"
            type="email"
            label="Email Address"
            placeholder="Enter your email"
            icon="📧"
            :error="errors.email"
            required
          />

          <Input
            v-model="credentials.password"
            type="password"
            label="Password"
            placeholder="Enter your password"
            icon="🔒"
            :error="errors.password"
            required
          />

          <div class="form-options">
            <label class="checkbox-label">
              <input type="checkbox" v-model="rememberMe" />
              <span>Remember me</span>
            </label>
            <a href="#" class="forgot-link">Forgot password?</a>
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            :loading="loading"
            class="login-btn"
          >
            Sign In
          </Button>

          <p v-if="authError" class="error-message">{{ authError }}</p>
        </form>

        <div class="login-footer">
          <p class="demo-info">
            💡 <strong>Demo:</strong> Use any email and password to login
          </p>
        </div>
      </div>

      <div class="login-background">
        <div class="bg-gradient"></div>
        <div class="bg-pattern"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useAuthStore } from '@/store/auth';
import Input from '@/components/common/Input.vue';
import Button from '@/components/common/Button.vue';

const router = useRouter();
const route = useRoute();
const authStore = useAuthStore();

const credentials = ref({
  email: '',
  password: '',
});

const rememberMe = ref(false);
const errors = ref({
  email: '',
  password: '',
});

const loading = computed(() => authStore.loading);
const authError = computed(() => authStore.error);

const validateForm = () => {
  errors.value = { email: '', password: '' };
  let isValid = true;

  if (!credentials.value.email) {
    errors.value.email = 'Email is required';
    isValid = false;
  } else if (!/\S+@\S+\.\S+/.test(credentials.value.email)) {
    errors.value.email = 'Email is invalid';
    isValid = false;
  }

  if (!credentials.value.password) {
    errors.value.password = 'Password is required';
    isValid = false;
  } else if (credentials.value.password.length < 6) {
    errors.value.password = 'Password must be at least 6 characters';
    isValid = false;
  }

  return isValid;
};

const handleLogin = async () => {
  if (!validateForm()) return;

  const result = await authStore.login(credentials.value);

  if (result.success) {
    const redirect = route.query.redirect || '/dashboard';
    router.push(redirect);
  }
};
</script>

<style lang="scss" scoped>
.login-page {
  min-height: 100vh;
  @include flex-center;
  position: relative;
  overflow: hidden;
}

.login-container {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 450px;
  padding: $spacing-lg;
}

.login-card {
  @include card;
  padding: $spacing-2xl;
  animation: fadeIn 0.6s ease-out;
}

.login-header {
  text-align: center;
  margin-bottom: $spacing-2xl;
}

.login-title {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: $spacing-md;
  margin-bottom: $spacing-md;
  font-size: $font-size-3xl;
  @include text-gradient;
}

.logo-icon {
  font-size: $font-size-4xl;
}

.login-subtitle {
  color: $gray-400;
  margin: 0;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: $spacing-lg;
}

.form-options {
  @include flex-between;
  font-size: $font-size-sm;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  color: $gray-400;
  cursor: pointer;

  input[type="checkbox"] {
    cursor: pointer;
  }
}

.forgot-link {
  color: $primary-light;
  text-decoration: none;

  &:hover {
    color: $accent;
    text-decoration: underline;
  }
}

.login-btn {
  width: 100%;
  margin-top: $spacing-md;
}

.error-message {
  color: $error;
  text-align: center;
  font-size: $font-size-sm;
  margin: 0;
  padding: $spacing-sm;
  background: rgba($error, 0.1);
  border-radius: $radius-md;
  border: 1px solid rgba($error, 0.3);
}

.login-footer {
  margin-top: $spacing-xl;
  padding-top: $spacing-lg;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.demo-info {
  text-align: center;
  color: $gray-400;
  font-size: $font-size-sm;
  margin: 0;
}

.login-background {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  pointer-events: none;
}

.bg-gradient {
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle, rgba($primary, 0.15) 0%, transparent 70%);
  animation: pulse 8s ease-in-out infinite;
}

.bg-pattern {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: 
    linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px);
  background-size: 50px 50px;
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1) rotate(0deg);
  }
  50% {
    transform: scale(1.1) rotate(5deg);
  }
}
</style>
