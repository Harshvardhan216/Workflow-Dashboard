<template>
  <div class="dashboard-layout">
    <Sidebar v-model:collapsed="sidebarCollapsed" />
    
    <div class="dashboard-main">
      <Header 
        title="Analytics" 
        @toggle-sidebar="toggleSidebar"
      />

      <main class="dashboard-content">
        <div class="container">
          <LoadingSpinner v-if="loading" message="Loading analytics..." />

          <div v-else-if="analytics" class="analytics-page">
            <!-- Overview Stats -->
            <section class="stats-section">
              <StatsCard
                label="Total Workflows"
                :value="analytics.totalWorkflows"
                icon="📊"
                iconBg="linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)"
              />
              <StatsCard
                label="Average Progress"
                :value="`${Math.round(analytics.averageProgress)}%`"
                icon="📈"
                iconBg="linear-gradient(135deg, #10b981 0%, #34d399 100%)"
              />
              <StatsCard
                label="Completion Rate"
                :value="`${completionRate}%`"
                icon="✅"
                iconBg="linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)"
              />
              <StatsCard
                label="Active Tasks"
                :value="analytics.statusDistribution['in-progress'] || 0"
                icon="⚙️"
                iconBg="linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)"
              />
            </section>

            <!-- Charts Section -->
            <div class="charts-grid">
              <!-- Status Distribution -->
              <Card>
                <h3>Status Distribution</h3>
                <div class="chart-container">
                  <div class="bar-chart">
                    <div 
                      v-for="(value, status) in analytics.statusDistribution"
                      :key="status"
                      class="bar-item"
                    >
                      <div class="bar-label">{{ capitalize(status) }}</div>
                      <div class="bar-wrapper">
                        <div 
                          class="bar-fill"
                          :class="`bar-${status}`"
                          :style="{ width: `${getPercentage(value, analytics.totalWorkflows)}%` }"
                        >
                          <span class="bar-value">{{ value }}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              <!-- Priority Distribution -->
              <Card>
                <h3>Priority Distribution</h3>
                <div class="chart-container">
                  <div class="pie-chart">
                    <div 
                      v-for="(value, priority) in analytics.priorityDistribution"
                      :key="priority"
                      class="pie-item"
                    >
                      <div :class="['pie-color', `priority-${priority}`]"></div>
                      <div class="pie-label">
                        <span class="pie-name">{{ capitalize(priority) }}</span>
                        <span class="pie-value">{{ value }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            <!-- Recent Activity -->
            <Card>
              <h3>Recent Workflows</h3>
              <div class="recent-table">
                <table>
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Status</th>
                      <th>Priority</th>
                      <th>Progress</th>
                      <th>Updated</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr 
                      v-for="workflow in analytics.recentActivity"
                      :key="workflow.id"
                      @click="viewWorkflow(workflow.id)"
                    >
                      <td class="title-cell">{{ truncate(workflow.title, 40) }}</td>
                      <td>
                        <span :class="['status-badge', workflow.status]">
                          {{ capitalize(workflow.status) }}
                        </span>
                      </td>
                      <td>
                        <span :class="['priority-badge', workflow.priority]">
                          {{ capitalize(workflow.priority) }}
                        </span>
                      </td>
                      <td>
                        <div class="progress-mini">
                          <div 
                            class="progress-mini-fill"
                            :style="{ width: `${workflow.progress}%` }"
                          ></div>
                          <span class="progress-mini-text">{{ workflow.progress }}%</span>
                        </div>
                      </td>
                      <td class="date-cell">{{ formatDate(workflow.updatedAt, 'relative') }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useWorkflowStore } from '@/store/workflow';
import Sidebar from '@/components/common/Sidebar.vue';
import Header from '@/components/common/Header.vue';
import Card from '@/components/common/Card.vue';
import StatsCard from '@/components/dashboard/StatsCard.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';
import { truncate, capitalize, formatDate } from '@/utils/helpers';

const router = useRouter();
const workflowStore = useWorkflowStore();

const sidebarCollapsed = ref(false);

const loading = computed(() => workflowStore.loading);
const analytics = computed(() => workflowStore.analytics);

const completionRate = computed(() => {
  if (!analytics.value) return 0;
  const completed = analytics.value.statusDistribution.completed || 0;
  const total = analytics.value.totalWorkflows || 1;
  return Math.round((completed / total) * 100);
});

const toggleSidebar = () => {
  sidebarCollapsed.value = !sidebarCollapsed.value;
};

const getPercentage = (value, total) => {
  return Math.round((value / total) * 100);
};

const viewWorkflow = (id) => {
  router.push({ name: 'WorkflowDetails', params: { id } });
};

onMounted(async () => {
  await workflowStore.fetchAnalytics();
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

.analytics-page {
  animation: fadeIn 0.5s ease-out;
}

.stats-section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: $spacing-lg;
  margin-bottom: $spacing-2xl;
}

.charts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: $spacing-xl;
  margin-bottom: $spacing-xl;
}

.chart-container {
  padding: $spacing-lg 0;
}

.bar-chart {
  display: flex;
  flex-direction: column;
  gap: $spacing-lg;
}

.bar-item {
  display: flex;
  flex-direction: column;
  gap: $spacing-xs;
}

.bar-label {
  font-size: $font-size-sm;
  color: $gray-400;
  font-weight: $font-weight-medium;
}

.bar-wrapper {
  background: rgba(255, 255, 255, 0.05);
  border-radius: $radius-md;
  height: 32px;
  position: relative;
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  border-radius: $radius-md;
  @include flex-center;
  justify-content: flex-end;
  padding-right: $spacing-md;
  transition: width 1s ease-out;
  position: relative;

  &.bar-pending {
    background: linear-gradient(90deg, $warning, lighten($warning, 10%));
  }

  &.bar-in-progress {
    background: linear-gradient(90deg, $info, lighten($info, 10%));
  }

  &.bar-completed {
    background: linear-gradient(90deg, $success, lighten($success, 10%));
  }

  &.bar-failed {
    background: linear-gradient(90deg, $error, lighten($error, 10%));
  }
}

.bar-value {
  color: $white;
  font-weight: $font-weight-semibold;
  font-size: $font-size-sm;
}

.pie-chart {
  display: flex;
  flex-direction: column;
  gap: $spacing-md;
}

.pie-item {
  display: flex;
  align-items: center;
  gap: $spacing-md;
  padding: $spacing-sm;
  border-radius: $radius-md;
  transition: background $transition-fast;

  &:hover {
    background: rgba(255, 255, 255, 0.05);
  }
}

.pie-color {
  width: 24px;
  height: 24px;
  border-radius: $radius-sm;

  &.priority-low {
    background: $success;
  }

  &.priority-medium {
    background: $warning;
  }

  &.priority-high,
  &.priority-critical {
    background: $error;
  }
}

.pie-label {
  flex: 1;
  @include flex-between;
}

.pie-name {
  color: $gray-300;
  font-weight: $font-weight-medium;
}

.pie-value {
  color: $white;
  font-weight: $font-weight-semibold;
}

.recent-table {
  overflow-x: auto;
  @include scrollbar;

  table {
    width: 100%;
    border-collapse: collapse;
  }

  thead {
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);

    th {
      padding: $spacing-md;
      text-align: left;
      font-size: $font-size-sm;
      font-weight: $font-weight-semibold;
      color: $gray-400;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
  }

  tbody {
    tr {
      border-bottom: 1px solid rgba(255, 255, 255, 0.05);
      cursor: pointer;
      transition: background $transition-fast;

      &:hover {
        background: rgba(255, 255, 255, 0.05);
      }

      td {
        padding: $spacing-md;
        color: $gray-300;
      }
    }
  }
}

.title-cell {
  font-weight: $font-weight-medium;
  color: $white;
}

.date-cell {
  color: $gray-500;
  font-size: $font-size-sm;
}

.priority-badge {
  padding: $spacing-xs $spacing-sm;
  border-radius: $radius-sm;
  font-size: $font-size-xs;
  font-weight: $font-weight-medium;
  display: inline-block;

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

.progress-mini {
  position: relative;
  width: 100px;
  height: 20px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: $radius-full;
  overflow: hidden;
}

.progress-mini-fill {
  height: 100%;
  background: linear-gradient(90deg, $primary, $accent);
  border-radius: $radius-full;
  transition: width $transition-base;
}

.progress-mini-text {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: $font-size-xs;
  font-weight: $font-weight-semibold;
  color: $white;
}
</style>
