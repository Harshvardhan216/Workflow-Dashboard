<template>
  <button 
    :class="['btn', `btn-${variant}`, `btn-${size}`, { 'btn-loading': loading, 'btn-disabled': disabled }]"
    :disabled="disabled || loading"
    @click="handleClick"
  >
    <span v-if="loading" class="btn-spinner"></span>
    <slot v-else></slot>
  </button>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue';

const props = defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: (value) => ['primary', 'secondary', 'success', 'warning', 'error', 'ghost'].includes(value),
  },
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg'].includes(value),
  },
  loading: {
    type: Boolean,
    default: false,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['click']);

const handleClick = (event) => {
  if (!props.disabled && !props.loading) {
    emit('click', event);
  }
};
</script>

<style lang="scss" scoped>
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: $spacing-sm;
  font-weight: $font-weight-medium;
  border-radius: $radius-md;
  cursor: pointer;
  transition: all $transition-base;
  border: none;
  outline: none;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 0;
    height: 0;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.3);
    transform: translate(-50%, -50%);
    transition: width 0.6s, height 0.6s;
  }

  &:hover::before {
    width: 300px;
    height: 300px;
  }

  &:active {
    transform: scale(0.98);
  }

  // Sizes
  &-sm {
    padding: $spacing-xs $spacing-md;
    font-size: $font-size-sm;
  }

  &-md {
    padding: $spacing-sm $spacing-lg;
    font-size: $font-size-base;
  }

  &-lg {
    padding: $spacing-md $spacing-xl;
    font-size: $font-size-lg;
  }

  // Variants
  &-primary {
    @include gradient-bg;
    color: $white;
    box-shadow: $shadow-md;

    &:hover {
      box-shadow: $shadow-lg, $shadow-glow;
      transform: translateY(-2px);
    }
  }

  &-secondary {
    background: $bg-card;
    color: $gray-100;
    border: 1px solid rgba(255, 255, 255, 0.1);

    &:hover {
      background: $bg-hover;
      border-color: rgba(255, 255, 255, 0.2);
    }
  }

  &-success {
    background: $success;
    color: $white;

    &:hover {
      background: darken($success, 10%);
    }
  }

  &-warning {
    background: $warning;
    color: $white;

    &:hover {
      background: darken($warning, 10%);
    }
  }

  &-error {
    background: $error;
    color: $white;

    &:hover {
      background: darken($error, 10%);
    }
  }

  &-ghost {
    background: transparent;
    color: $primary-light;
    border: 1px solid $primary-light;

    &:hover {
      background: rgba($primary, 0.1);
    }
  }

  // States
  &-loading,
  &-disabled {
    opacity: 0.6;
    cursor: not-allowed;
    pointer-events: none;
  }

  &-spinner {
    width: 16px;
    height: 16px;
    border: 2px solid rgba(255, 255, 255, 0.3);
    border-top-color: $white;
    border-radius: 50%;
    animation: spin 0.6s linear infinite;
  }
}
</style>
