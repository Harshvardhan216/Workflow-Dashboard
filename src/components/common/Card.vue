<template>
  <div :class="['card', { 'card-hover': hover, 'card-clickable': clickable }]" @click="handleClick">
    <slot></slot>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue';

const props = defineProps({
  hover: {
    type: Boolean,
    default: true,
  },
  clickable: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['click']);

const handleClick = () => {
  if (props.clickable) {
    emit('click');
  }
};
</script>

<style lang="scss" scoped>
.card {
  @include card;

  &-hover {
    &:hover {
      transform: translateY(-4px);
      box-shadow: $shadow-xl;
      border-color: rgba(255, 255, 255, 0.2);
    }
  }

  &-clickable {
    cursor: pointer;
  }
}
</style>
