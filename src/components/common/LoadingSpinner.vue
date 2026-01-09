<template>
  <div class="loading-spinner">
    <div class="spinner"></div>
    <p v-if="message" class="loading-message">{{ message }}</p>
  </div>
</template>

<script setup>
import { defineProps } from 'vue';

defineProps({
  message: {
    type: String,
    default: '',
  },
});
</script>

<style lang="scss" scoped>
.loading-spinner {
  @include flex-center;
  flex-direction: column;
  gap: $spacing-md;
  padding: $spacing-xl;
}

.spinner {
  width: 48px;
  height: 48px;
  border: 4px solid rgba(255, 255, 255, 0.1);
  border-top-color: $primary;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

.loading-message {
  color: $gray-400;
  font-size: $font-size-sm;
  margin: 0;
}
</style>
