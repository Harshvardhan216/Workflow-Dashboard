<template>
  <header class="app-header">
    <div class="header-container">
      <div class="header-left">
        <button class="menu-toggle" @click="$emit('toggle-sidebar')">
          ☰
        </button>
        <h2 class="header-title">{{ title }}</h2>
      </div>

      <div class="header-right">
        <div class="search-box">
          <input
            type="text"
            placeholder="Search workflows..."
            class="search-input"
            :value="searchQuery"
            @input="handleSearch"
          />
          <span class="search-icon">🔍</span>
        </div>

        <div class="user-menu">
          <div class="user-avatar" @click="toggleDropdown">
            <img :src="user.avatar" :alt="user.name" />
          </div>
          <Transition name="dropdown">
            <div v-if="showDropdown" class="dropdown-menu">
              <div class="dropdown-header">
                <p class="user-name">{{ user.name }}</p>
                <p class="user-email">{{ user.email }}</p>
              </div>
              <div class="dropdown-divider"></div>
              <button class="dropdown-item" @click="navigateTo('Settings')">
                ⚙️ Settings
              </button>
              <button class="dropdown-item logout" @click="handleLogout">
                🚪 Logout
              </button>
            </div>
          </Transition>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, defineProps, defineEmits, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/store/auth';
import { debounce } from '@/utils/helpers';

const props = defineProps({
  title: {
    type: String,
    default: 'Dashboard',
  },
  searchQuery: {
    type: String,
    default: '',
  },
});

const emit = defineEmits(['toggle-sidebar', 'search']);

const router = useRouter();
const authStore = useAuthStore();
const showDropdown = ref(false);

const user = computed(() => ({
  name: authStore.userName,
  email: authStore.userEmail,
  avatar: authStore.userAvatar,
}));

const toggleDropdown = () => {
  showDropdown.value = !showDropdown.value;
};

const handleSearch = debounce((event) => {
  emit('search', event.target.value);
}, 300);

const navigateTo = (routeName) => {
  router.push({ name: routeName });
  showDropdown.value = false;
};

const handleLogout = () => {
  authStore.logout();
  router.push({ name: 'Login' });
};
</script>

<style lang="scss" scoped>
.app-header {
  background: $bg-secondary;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  position: sticky;
  top: 0;
  z-index: $z-sticky;
  backdrop-filter: blur(10px);
}

.header-container {
  @include flex-between;
  padding: $spacing-md $spacing-lg;
  max-width: 100%;
}

.header-left {
  display: flex;
  align-items: center;
  gap: $spacing-lg;
}

.menu-toggle {
  background: transparent;
  border: none;
  color: $gray-300;
  font-size: $font-size-2xl;
  cursor: pointer;
  padding: $spacing-xs;
  border-radius: $radius-md;
  transition: all $transition-fast;

  &:hover {
    background: rgba(255, 255, 255, 0.05);
    color: $white;
  }

  @include responsive(lg) {
    display: none;
  }
}

.header-title {
  margin: 0;
  font-size: $font-size-xl;
  color: $white;
}

.header-right {
  display: flex;
  align-items: center;
  gap: $spacing-lg;
}

.search-box {
  position: relative;
  display: none;

  @include responsive(md) {
    display: block;
  }
}

.search-input {
  padding: $spacing-sm $spacing-md;
  padding-right: calc($spacing-md * 3);
  background: $bg-card;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: $radius-full;
  color: $gray-100;
  font-size: $font-size-sm;
  width: 250px;
  transition: all $transition-base;

  &::placeholder {
    color: $gray-500;
  }

  &:focus {
    outline: none;
    width: 350px;
    border-color: $primary;
    box-shadow: 0 0 0 3px rgba($primary, 0.1);
  }
}

.search-icon {
  position: absolute;
  right: $spacing-md;
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
}

.user-menu {
  position: relative;
}

.user-avatar {
  width: 40px;
  height: 40px;
  border-radius: $radius-full;
  overflow: hidden;
  cursor: pointer;
  border: 2px solid transparent;
  transition: border-color $transition-fast;

  &:hover {
    border-color: $primary;
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.dropdown-menu {
  position: absolute;
  top: calc(100% + $spacing-sm);
  right: 0;
  background: $bg-secondary;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: $radius-lg;
  min-width: 200px;
  box-shadow: $shadow-xl;
  overflow: hidden;
}

.dropdown-header {
  padding: $spacing-md;
}

.user-name {
  margin: 0;
  font-weight: $font-weight-semibold;
  color: $white;
}

.user-email {
  margin: $spacing-xs 0 0;
  font-size: $font-size-sm;
  color: $gray-400;
}

.dropdown-divider {
  height: 1px;
  background: rgba(255, 255, 255, 0.1);
}

.dropdown-item {
  width: 100%;
  padding: $spacing-md;
  background: transparent;
  border: none;
  color: $gray-300;
  text-align: left;
  cursor: pointer;
  transition: all $transition-fast;
  font-size: $font-size-sm;

  &:hover {
    background: rgba(255, 255, 255, 0.05);
    color: $white;
  }

  &.logout {
    color: $error;
  }
}

.dropdown-enter-active,
.dropdown-leave-active {
  transition: all $transition-base;
}

.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
