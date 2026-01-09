<template>
  <div class="dashboard-layout">
    <Sidebar v-model:collapsed="sidebarCollapsed" />
    
    <div class="dashboard-main">
      <Header 
        title="Settings" 
        @toggle-sidebar="toggleSidebar"
      />

      <main class="dashboard-content">
        <div class="container">
          <div class="settings-page">
            <Card>
              <h2>Account Settings</h2>
              <div class="settings-section">
                <div class="setting-item">
                  <div class="setting-info">
                    <h4>Profile Information</h4>
                    <p>Update your account details and preferences</p>
                  </div>
                  <Button variant="secondary">Edit Profile</Button>
                </div>

                <div class="setting-item">
                  <div class="setting-info">
                    <h4>Email Notifications</h4>
                    <p>Manage how you receive notifications</p>
                  </div>
                  <label class="toggle-switch">
                    <input type="checkbox" v-model="settings.emailNotifications" />
                    <span class="toggle-slider"></span>
                  </label>
                </div>

                <div class="setting-item">
                  <div class="setting-info">
                    <h4>Dark Mode</h4>
                    <p>Toggle dark mode theme</p>
                  </div>
                  <label class="toggle-switch">
                    <input type="checkbox" v-model="settings.darkMode" checked />
                    <span class="toggle-slider"></span>
                  </label>
                </div>
              </div>
            </Card>

            <Card>
              <h2>Preferences</h2>
              <div class="settings-section">
                <div class="setting-item">
                  <div class="setting-info">
                    <h4>Language</h4>
                    <p>Select your preferred language</p>
                  </div>
                  <select v-model="settings.language" class="settings-select">
                    <option value="en">English</option>
                    <option value="es">Spanish</option>
                    <option value="fr">French</option>
                    <option value="de">German</option>
                  </select>
                </div>

                <div class="setting-item">
                  <div class="setting-info">
                    <h4>Timezone</h4>
                    <p>Set your local timezone</p>
                  </div>
                  <select v-model="settings.timezone" class="settings-select">
                    <option value="UTC">UTC</option>
                    <option value="EST">Eastern Time</option>
                    <option value="PST">Pacific Time</option>
                    <option value="IST">India Standard Time</option>
                  </select>
                </div>

                <div class="setting-item">
                  <div class="setting-info">
                    <h4>Items Per Page</h4>
                    <p>Number of workflows to display per page</p>
                  </div>
                  <select v-model="settings.itemsPerPage" class="settings-select">
                    <option :value="12">12</option>
                    <option :value="24">24</option>
                    <option :value="48">48</option>
                  </select>
                </div>
              </div>
            </Card>

            <Card>
              <h2>Security</h2>
              <div class="settings-section">
                <div class="setting-item">
                  <div class="setting-info">
                    <h4>Change Password</h4>
                    <p>Update your account password</p>
                  </div>
                  <Button variant="secondary">Change Password</Button>
                </div>

                <div class="setting-item">
                  <div class="setting-info">
                    <h4>Two-Factor Authentication</h4>
                    <p>Add an extra layer of security</p>
                  </div>
                  <Button variant="primary">Enable 2FA</Button>
                </div>
              </div>
            </Card>

            <div class="settings-actions">
              <Button variant="primary" @click="saveSettings">
                Save Changes
              </Button>
              <Button variant="secondary" @click="resetSettings">
                Reset to Defaults
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import Sidebar from '@/components/common/Sidebar.vue';
import Header from '@/components/common/Header.vue';
import Card from '@/components/common/Card.vue';
import Button from '@/components/common/Button.vue';

const sidebarCollapsed = ref(false);

const settings = ref({
  emailNotifications: true,
  darkMode: true,
  language: 'en',
  timezone: 'UTC',
  itemsPerPage: 12,
});

const toggleSidebar = () => {
  sidebarCollapsed.value = !sidebarCollapsed.value;
};

const saveSettings = () => {
  // Save settings to localStorage or API
  localStorage.setItem('userSettings', JSON.stringify(settings.value));
  alert('Settings saved successfully!');
};

const resetSettings = () => {
  settings.value = {
    emailNotifications: true,
    darkMode: true,
    language: 'en',
    timezone: 'UTC',
    itemsPerPage: 12,
  };
};
</script>

<style lang="scss" scoped>
.dashboard-layout {
  display: flex;
  min-height: 100vh;
}

.dashboard-main {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.dashboard-content {
  flex: 1;
  padding: $spacing-xl 0;
}

.settings-page {
  max-width: 900px;
  display: flex;
  flex-direction: column;
  gap: $spacing-xl;
  animation: fadeIn 0.5s ease-out;

  h2 {
    margin-bottom: $spacing-lg;
    color: $white;
  }
}

.settings-section {
  display: flex;
  flex-direction: column;
  gap: $spacing-lg;
}

.setting-item {
  @include flex-between;
  padding: $spacing-lg;
  background: rgba(255, 255, 255, 0.02);
  border-radius: $radius-md;
  border: 1px solid rgba(255, 255, 255, 0.05);
  gap: $spacing-lg;
  flex-wrap: wrap;

  &:hover {
    background: rgba(255, 255, 255, 0.05);
  }
}

.setting-info {
  flex: 1;
  min-width: 200px;

  h4 {
    margin: 0 0 $spacing-xs 0;
    color: $white;
    font-size: $font-size-base;
    font-weight: $font-weight-semibold;
  }

  p {
    margin: 0;
    color: $gray-400;
    font-size: $font-size-sm;
  }
}

.settings-select {
  padding: $spacing-sm $spacing-md;
  background: $bg-card;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: $radius-md;
  color: $gray-100;
  font-size: $font-size-sm;
  cursor: pointer;
  min-width: 150px;

  &:focus {
    outline: none;
    border-color: $primary;
  }

  option {
    background: $bg-secondary;
  }
}

.toggle-switch {
  position: relative;
  display: inline-block;
  width: 52px;
  height: 28px;
  cursor: pointer;

  input {
    opacity: 0;
    width: 0;
    height: 0;

    &:checked + .toggle-slider {
      background: $primary;

      &::before {
        transform: translateX(24px);
      }
    }
  }
}

.toggle-slider {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: $gray-600;
  border-radius: $radius-full;
  transition: background $transition-base;

  &::before {
    content: '';
    position: absolute;
    height: 20px;
    width: 20px;
    left: 4px;
    bottom: 4px;
    background: $white;
    border-radius: 50%;
    transition: transform $transition-base;
  }
}

.settings-actions {
  display: flex;
  gap: $spacing-md;
  justify-content: flex-end;
  padding-top: $spacing-lg;
}
</style>
