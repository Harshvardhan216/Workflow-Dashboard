<template>
  <div class="not-found-page">
    <div class="not-found-content">
      <h1 class="error-code">404</h1>
      <h2 class="error-title">Page Not Found</h2>
      <p class="error-message">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <div class="error-actions">
        <Button variant="primary" @click="goHome">
          Go to Dashboard
        </Button>
        <Button variant="ghost" @click="goBack">
          Go Back
        </Button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
import Button from '@/components/common/Button.vue';

const router = useRouter();

const goHome = () => {
  router.push({ name: 'Dashboard' });
};

const goBack = () => {
  router.back();
};
</script>

<style lang="scss" scoped>
.not-found-page {
  min-height: 100vh;
  @include flex-center;
  text-align: center;
  padding: $spacing-xl;
}

.not-found-content {
  max-width: 600px;
  animation: fadeIn 0.6s ease-out;
}

.error-code {
  font-size: 8rem;
  font-weight: $font-weight-bold;
  @include text-gradient;
  margin: 0;
  line-height: 1;
}

.error-title {
  font-size: $font-size-3xl;
  color: $white;
  margin: $spacing-lg 0;
}

.error-message {
  color: $gray-400;
  font-size: $font-size-lg;
  margin-bottom: $spacing-2xl;
}

.error-actions {
  display: flex;
  gap: $spacing-md;
  justify-content: center;
  flex-wrap: wrap;
}
</style>
