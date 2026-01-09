<template>
  <Card :clickable="true" @click="navigateToDetails">
    <div class="workflow-card">
      <div class="workflow-header">
        <h4 class="workflow-title">{{ truncate(workflow.title, 50) }}</h4>
        <span :class="['status-badge', workflow.status]">
          {{ capitalize(workflow.status) }}
        </span>
      </div>

      <p class="workflow-description">
        {{ truncate(workflow.description, 100) }}
      </p>

      <div class="workflow-meta">
        <div class="meta-item">
          <span class="meta-label">Priority:</span>
          <span :class="['priority-badge', workflow.priority]">
            {{ capitalize(workflow.priority) }}
          </span>
        </div>
        <div class="meta-item">
          <span class="meta-label">Assignee:</span>
          <span class="meta-value">{{ workflow.assignee }}</span>
        </div>
      </div>

      <div class="workflow-progress">
        <div class="progress-header">
          <span class="progress-label">Progress</span>
          <span class="progress-value">{{ workflow.progress }}%</span>
        </div>
        <div class="progress-bar">
          <div 
            class="progress-fill" 
            :style="{ width: `${workflow.progress}%` }"
          ></div>
        </div>
      </div>

      <div class="workflow-tags">
        <span 
          v-for="tag in workflow.tags" 
          :key="tag" 
          class="tag"
        >
          {{ tag }}
        </span>
      </div>

      <div class="workflow-footer">
        <span class="footer-text">
          Updated {{ formatDate(workflow.updatedAt, 'relative') }}
        </span>
      </div>
    </div>
  </Card>
</template>

<script setup>
import { defineProps } from 'vue';
import { useRouter } from 'vue-router';
import Card from '@/components/common/Card.vue';
import { truncate, capitalize, formatDate } from '@/utils/helpers';

const props = defineProps({
  workflow: {
    type: Object,
    required: true,
  },
});

const router = useRouter();

const navigateToDetails = () => {
  router.push({ name: 'WorkflowDetails', params: { id: props.workflow.id } });
};
</script>

<style lang="scss" scoped>
.workflow-card {
  display: flex;
  flex-direction: column;
  gap: $spacing-md;
  height: 100%;
}

.workflow-header {
  @include flex-between;
  align-items: flex-start;
  gap: $spacing-md;
}

.workflow-title {
  margin: 0;
  font-size: $font-size-lg;
  font-weight: $font-weight-semibold;
  color: $white;
  flex: 1;
}

.workflow-description {
  color: $gray-400;
  font-size: $font-size-sm;
  line-height: 1.6;
  margin: 0;
}

.workflow-meta {
  display: flex;
  flex-direction: column;
  gap: $spacing-xs;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  font-size: $font-size-sm;
}

.meta-label {
  color: $gray-500;
  font-weight: $font-weight-medium;
}

.meta-value {
  color: $gray-300;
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

.workflow-progress {
  display: flex;
  flex-direction: column;
  gap: $spacing-xs;
}

.progress-header {
  @include flex-between;
  font-size: $font-size-sm;
}

.progress-label {
  color: $gray-500;
}

.progress-value {
  color: $primary-light;
  font-weight: $font-weight-semibold;
}

.progress-bar {
  height: 6px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: $radius-full;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, $primary 0%, $accent 100%);
  border-radius: $radius-full;
  transition: width $transition-slow;
}

.workflow-tags {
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

.workflow-footer {
  margin-top: auto;
  padding-top: $spacing-md;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
}

.footer-text {
  font-size: $font-size-xs;
  color: $gray-500;
}
</style>
