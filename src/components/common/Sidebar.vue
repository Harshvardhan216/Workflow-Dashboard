<template>
  <aside :class="['sidebar', { 'sidebar-collapsed': collapsed }]">
    <div class="sidebar-header">
      <h1 class="sidebar-logo">
        <span class="logo-icon">⚡</span>
        <span v-if="!collapsed" class="logo-text">WorkflowHub</span>
      </h1>
    </div>

    <nav class="sidebar-nav">
      <router-link
        v-for="item in navItems"
        :key="item.name"
        :to="{ name: item.name }"
        class="nav-item"
        :class="{ active: isActive(item.name) }"
      >
        <span class="nav-icon">{{ item.icon }}</span>
        <span v-if="!collapsed" class="nav-label">{{ item.label }}</span>
      </router-link>
    </nav>

    <div class="sidebar-footer">
      <button class="collapse-btn" @click="toggleCollapse">
        {{ collapsed ? '→' : '←' }}
      </button>
    </div>
  </aside>
</template>

<script setup>
import { ref, defineProps, defineEmits } from 'vue';
import { useRoute } from 'vue-router';

const props = defineProps({
  collapsed: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['update:collapsed']);

const route = useRoute();

const navItems = [
  { name: 'Dashboard', label: 'Dashboard', icon: '📊' },
  { name: 'Analytics', label: 'Analytics', icon: '📈' },
  { name: 'Settings', label: 'Settings', icon: '⚙️' },
];

const isActive = (name) => {
  return route.name === name;
};

const toggleCollapse = () => {
  emit('update:collapsed', !props.collapsed);
};
</script>

<style lang="scss" scoped>
.sidebar {
  background: $bg-secondary;
  border-right: 1px solid rgba(255, 255, 255, 0.1);
  height: 100vh;
  position: sticky;
  top: 0;
  display: flex;
  flex-direction: column;
  width: 260px;
  transition: width $transition-base;
  z-index: $z-fixed;

  &-collapsed {
    width: 80px;
  }

  @media (max-width: $breakpoint-lg) {
    position: fixed;
    left: 0;
    top: 0;
    transform: translateX(-100%);

    &.sidebar-open {
      transform: translateX(0);
    }
  }
}

.sidebar-header {
  padding: $spacing-lg;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.sidebar-logo {
  margin: 0;
  display: flex;
  align-items: center;
  gap: $spacing-md;
  font-size: $font-size-xl;
  font-weight: $font-weight-bold;
  @include text-gradient;
}

.logo-icon {
  font-size: $font-size-2xl;
}

.logo-text {
  white-space: nowrap;
}

.sidebar-nav {
  flex: 1;
  padding: $spacing-lg 0;
  overflow-y: auto;
  @include scrollbar;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: $spacing-md;
  padding: $spacing-md $spacing-lg;
  color: $gray-400;
  text-decoration: none;
  transition: all $transition-fast;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 3px;
    background: $primary;
    transform: scaleY(0);
    transition: transform $transition-fast;
  }

  &:hover {
    background: rgba(255, 255, 255, 0.05);
    color: $white;
  }

  &.active {
    background: rgba($primary, 0.1);
    color: $primary-light;

    &::before {
      transform: scaleY(1);
    }
  }
}

.nav-icon {
  font-size: $font-size-xl;
  flex-shrink: 0;
}

.nav-label {
  font-weight: $font-weight-medium;
  white-space: nowrap;
}

.sidebar-footer {
  padding: $spacing-lg;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.collapse-btn {
  width: 100%;
  padding: $spacing-sm;
  background: $bg-card;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: $radius-md;
  color: $gray-400;
  cursor: pointer;
  transition: all $transition-fast;
  font-size: $font-size-lg;

  &:hover {
    background: $bg-hover;
    color: $white;
    border-color: $primary;
  }
}
</style>
