<template>
  <Card>
    <div class="stats-card">
      <div class="stats-icon" :style="{ background: iconBg }">
        {{ icon }}
      </div>
      <div class="stats-content">
        <p class="stats-label">{{ label }}</p>
        <h3 class="stats-value">{{ value }}</h3>
        <p v-if="change" :class="['stats-change', changeClass]">
          {{ change }}
        </p>
      </div>
    </div>
  </Card>
</template>

<script setup>
import { defineProps, computed } from 'vue';
import Card from '@/components/common/Card.vue';

const props = defineProps({
  label: {
    type: String,
    required: true,
  },
  value: {
    type: [String, Number],
    required: true,
  },
  icon: {
    type: String,
    default: '📊',
  },
  iconBg: {
    type: String,
    default: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
  },
  change: {
    type: String,
    default: '',
  },
  changeType: {
    type: String,
    default: 'neutral',
    validator: (value) => ['positive', 'negative', 'neutral'].includes(value),
  },
});

const changeClass = computed(() => {
  return `change-${props.changeType}`;
});
</script>

<style lang="scss" scoped>
.stats-card {
  display: flex;
  align-items: center;
  gap: $spacing-lg;
}

.stats-icon {
  width: 64px;
  height: 64px;
  border-radius: $radius-lg;
  @include flex-center;
  font-size: 2rem;
  flex-shrink: 0;
  box-shadow: $shadow-md;
}

.stats-content {
  flex: 1;
}

.stats-label {
  margin: 0;
  font-size: $font-size-sm;
  color: $gray-400;
  font-weight: $font-weight-medium;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.stats-value {
  margin: $spacing-xs 0;
  font-size: $font-size-3xl;
  font-weight: $font-weight-bold;
  @include text-gradient;
}

.stats-change {
  margin: 0;
  font-size: $font-size-sm;
  font-weight: $font-weight-medium;

  &.change-positive {
    color: $success;
  }

  &.change-negative {
    color: $error;
  }

  &.change-neutral {
    color: $gray-400;
  }
}
</style>
