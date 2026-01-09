<template>
  <div class="dashboard-layout">
    <Sidebar v-model:collapsed="sidebarCollapsed" />
    
    <div class="dashboard-main">
      <Header 
        title="Workflow Details" 
        @toggle-sidebar="toggleSidebar"
      />

      <main class="dashboard-content">
        <div class="container">
          <LoadingSpinner v-if="loading" message="Loading workflow details..." />

          <div v-else-if="workflow" class="workflow-details">
            <!-- Header -->
            <div class="details-header">
              <div class="header-left">
                <Button variant="ghost" @click="goBack">← Back</Button>
                <h1 class="workflow-title">{{ workflow.title }}</h1>
              </div>
              <div class="header-actions">
                <Button variant="secondary" @click="editWorkflow">Edit</Button>
                <Button variant="error" @click="deleteWorkflow">Delete</Button>
              </div>
            </div>

            <!-- Main Content -->
            <div class="details-grid">
              <!-- Left Column -->
              <div class="details-main">
                <Card>
                  <h3>Description</h3>
                  <p class="description">{{ workflow.description }}</p>
                </Card>

                <Card>
                  <h3>Activity Timeline</h3>
                  <div class="timeline">
                    <div 
                      v-for="activity in workflow.activities" 
                      :key="activity.id"
                      class="timeline-item"
                    >
                      <div class="timeline-marker"></div>
                      <div class="timeline-content">
                        <div class="timeline-header">
                          <strong>{{ activity.user }}</strong>
                          <span class="timeline-action">{{ activity.action }}</span>
                        </div>
                        <p class="timeline-message">{{ truncate(activity.message, 150) }}</p>
                        <span class="timeline-time">
                          {{ formatDate(activity.timestamp, 'relative') }}
                        </span>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>

              <!-- Right Column -->
              <div class="details-sidebar">
                <Card>
                  <h3>Details</h3>
                  <div class="detail-list">
                    <div class="detail-item">
                      <span class="detail-label">Status</span>
                      <span :class="['status-badge', workflow.status]">
                        {{ capitalize(workflow.status) }}
                      </span>
                    </div>
                    <div class="detail-item">
                      <span class="detail-label">Priority</span>
                      <span :class="['priority-badge', workflow.priority]">
                        {{ capitalize(workflow.priority) }}
                      </span>
                    </div>
                    <div class="detail-item">
                      <span class="detail-label">Assignee</span>
                      <span class="detail-value">{{ workflow.assignee }}</span>
                    </div>
                    <div class="detail-item">
                      <span class="detail-label">Created</span>
                      <span class="detail-value">
                        {{ formatDate(workflow.createdAt, 'long') }}
                      </span>
                    </div>
                    <div class="detail-item">
                      <span class="detail-label">Updated</span>
                      <span class="detail-value">
                        {{ formatDate(workflow.updatedAt, 'long') }}
                      </span>
                    </div>
                  </div>
                </Card>

                <Card>
                  <h3>Progress</h3>
                  <div class="progress-display">
                    <div class="progress-circle">
                      <svg viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="45" class="progress-bg" />
                        <circle 
                          cx="50" 
                          cy="50" 
                          r="45" 
                          class="progress-bar"
                          :style="{ strokeDashoffset: progressOffset }"
                        />
                      </svg>
                      <div class="progress-text">{{ workflow.progress }}%</div>
                    </div>
                  </div>
                </Card>

                <Card>
                  <h3>Tags</h3>
                  <div class="tags-list">
                    <span 
                      v-for="tag in workflow.tags" 
                      :key="tag" 
                      class="tag"
                    >
                      {{ tag }}
                    </span>
                  </div>
                </Card>
              </div>
            </div>
          </div>

          <div v-else class="error-state">
            <h2>Workflow not found</h2>
            <Button variant="primary" @click="goBack">Go Back</Button>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useWorkflowStore } from '@/store/workflow';
import Sidebar from '@/components/common/Sidebar.vue';
import Header from '@/components/common/Header.vue';
import Card from '@/components/common/Card.vue';
import Button from '@/components/common/Button.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';
import { truncate, capitalize, formatDate } from '@/utils/helpers';

const route = useRoute();
const router = useRouter();
const workflowStore = useWorkflowStore();

const sidebarCollapsed = ref(false);

const loading = computed(() => workflowStore.loading);
const workflow = computed(() => workflowStore.currentWorkflow);

const progressOffset = computed(() => {
  if (!workflow.value) return 283;
  const circumference = 2 * Math.PI * 45;
  return circumference - (workflow.value.progress / 100) * circumference;
});

const toggleSidebar = () => {
  sidebarCollapsed.value = !sidebarCollapsed.value;
};

const goBack = () => {
  router.push({ name: 'Dashboard' });
};

const editWorkflow = () => {
  // Placeholder for edit functionality
  alert('Edit functionality would be implemented here');
};

const deleteWorkflow = async () => {
  if (confirm('Are you sure you want to delete this workflow?')) {
    await workflowStore.deleteWorkflow(workflow.value.id);
    router.push({ name: 'Dashboard' });
  }
};

onMounted(async () => {
  const workflowId = route.params.id;
  await workflowStore.fetchWorkflowById(workflowId);
});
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

.workflow-details {
  animation: fadeIn 0.5s ease-out;
}

.details-header {
  @include flex-between;
  margin-bottom: $spacing-2xl;
  flex-wrap: wrap;
  gap: $spacing-lg;
}

.header-left {
  display: flex;
  align-items: center;
  gap: $spacing-lg;
}

.workflow-title {
  margin: 0;
  font-size: $font-size-3xl;
  @include text-gradient;
}

.header-actions {
  display: flex;
  gap: $spacing-md;
}

.details-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: $spacing-xl;

  @include responsive(lg) {
    grid-template-columns: 2fr 1fr;
  }
}

.details-main,
.details-sidebar {
  display: flex;
  flex-direction: column;
  gap: $spacing-lg;
}

.description {
  color: $gray-300;
  line-height: 1.8;
}

.timeline {
  display: flex;
  flex-direction: column;
  gap: $spacing-lg;
}

.timeline-item {
  display: flex;
  gap: $spacing-md;
  position: relative;

  &:not(:last-child)::before {
    content: '';
    position: absolute;
    left: 6px;
    top: 24px;
    bottom: -$spacing-lg;
    width: 2px;
    background: rgba(255, 255, 255, 0.1);
  }
}

.timeline-marker {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: $primary;
  flex-shrink: 0;
  margin-top: 4px;
  box-shadow: 0 0 0 4px rgba($primary, 0.2);
}

.timeline-content {
  flex: 1;
}

.timeline-header {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  margin-bottom: $spacing-xs;
  color: $white;
}

.timeline-action {
  color: $gray-400;
  font-size: $font-size-sm;
}

.timeline-message {
  color: $gray-300;
  font-size: $font-size-sm;
  margin: $spacing-xs 0;
}

.timeline-time {
  color: $gray-500;
  font-size: $font-size-xs;
}

.detail-list {
  display: flex;
  flex-direction: column;
  gap: $spacing-md;
}

.detail-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: $spacing-md;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);

  &:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }
}

.detail-label {
  color: $gray-500;
  font-size: $font-size-sm;
  font-weight: $font-weight-medium;
}

.detail-value {
  color: $gray-300;
  font-size: $font-size-sm;
  text-align: right;
}

.priority-badge {
  padding: $spacing-xs $spacing-sm;
  border-radius: $radius-sm;
  font-size: $font-size-xs;
  font-weight: $font-weight-medium;

  &.low {
    background: rgba($success, 0.1);
    color: $success;
  }

  &.medium {
    background: rgba($warning, 0.1);
    color: $warning;
  }

  &.high,
  &.critical {
    background: rgba($error, 0.1);
    color: $error;
  }
}

.progress-display {
  @include flex-center;
  padding: $spacing-lg 0;
}

.progress-circle {
  position: relative;
  width: 150px;
  height: 150px;

  svg {
    transform: rotate(-90deg);
  }

  circle {
    fill: none;
    stroke-width: 8;
  }

  .progress-bg {
    stroke: rgba(255, 255, 255, 0.05);
  }

  .progress-bar {
    stroke: url(#gradient);
    stroke-linecap: round;
    stroke-dasharray: 283;
    transition: stroke-dashoffset 1s ease-out;
  }
}

.progress-text {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: $font-size-2xl;
  font-weight: $font-weight-bold;
  @include text-gradient;
}

.tags-list {
  display: flex;
  flex-wrap: wrap;
  gap: $spacing-xs;
}

.tag {
  padding: $spacing-xs $spacing-sm;
  background: rgba($primary, 0.1);
  color: $primary-light;
  border-radius: $radius-sm;
  font-size: $font-size-xs;
  border: 1px solid rgba($primary, 0.2);
}

.error-state {
  @include flex-center;
  flex-direction: column;
  gap: $spacing-lg;
  padding: $spacing-3xl;
  text-align: center;
}
</style>
