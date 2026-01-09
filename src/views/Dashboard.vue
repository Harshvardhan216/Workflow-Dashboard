<template>
  <div class="dashboard-layout">
    <Sidebar v-model:collapsed="sidebarCollapsed" />
    
    <div class="dashboard-main">
      <Header 
        title="Dashboard" 
        :search-query="searchQuery"
        @toggle-sidebar="toggleSidebar"
        @search="handleSearch"
      />

      <main class="dashboard-content">
        <div class="container">
          <!-- Stats Section -->
          <section class="stats-section">
            <StatsCard
              label="Total Workflows"
              :value="statusCounts.total || 0"
              icon="📋"
              iconBg="linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)"
              change="+12% from last month"
              changeType="positive"
            />
            <StatsCard
              label="In Progress"
              :value="statusCounts['in-progress'] || 0"
              icon="⚙️"
              iconBg="linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)"
            />
            <StatsCard
              label="Completed"
              :value="statusCounts.completed || 0"
              icon="✅"
              iconBg="linear-gradient(135deg, #10b981 0%, #34d399 100%)"
              change="+8% from last month"
              changeType="positive"
            />
            <StatsCard
              label="Pending"
              :value="statusCounts.pending || 0"
              icon="⏳"
              iconBg="linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)"
            />
          </section>

          <!-- Filters Section -->
          <section class="filters-section">
            <div class="filters-header">
              <h2>Workflows</h2>
              <div class="filters-actions">
                <select 
                  v-model="selectedStatus" 
                  class="filter-select"
                  @change="handleFilterChange"
                >
                  <option value="">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                  <option value="failed">Failed</option>
                </select>
                <Button variant="primary" @click="openCreateModal">
                  + New Workflow
                </Button>
              </div>
            </div>
          </section>

          <!-- Workflows Grid -->
          <section class="workflows-section">
            <LoadingSpinner v-if="loading" message="Loading workflows..." />
            
            <div v-else-if="filteredWorkflows.length > 0" class="workflows-grid">
              <WorkflowCard
                v-for="workflow in filteredWorkflows"
                :key="workflow.id"
                :workflow="workflow"
              />
            </div>

            <div v-else class="empty-state">
              <div class="empty-icon">📭</div>
              <h3>No workflows found</h3>
              <p>Try adjusting your filters or create a new workflow</p>
              <Button variant="primary" @click="openCreateModal">
                Create Workflow
              </Button>
            </div>
          </section>
        </div>
      </main>
    </div>

    <!-- Create Workflow Modal -->
    <Modal v-model="showCreateModal" title="Create New Workflow">
      <div class="modal-form">
        <Input
          v-model="newWorkflow.title"
          label="Title"
          placeholder="Enter workflow title"
          required
        />
        <Input
          v-model="newWorkflow.description"
          label="Description"
          placeholder="Enter workflow description"
        />
      </div>
      <template #footer>
        <Button variant="secondary" @click="showCreateModal = false">
          Cancel
        </Button>
        <Button variant="primary" @click="createWorkflow" :loading="creating">
          Create
        </Button>
      </template>
    </Modal>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useWorkflowStore } from '@/store/workflow';
import Sidebar from '@/components/common/Sidebar.vue';
import Header from '@/components/common/Header.vue';
import StatsCard from '@/components/dashboard/StatsCard.vue';
import WorkflowCard from '@/components/dashboard/WorkflowCard.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';
import Button from '@/components/common/Button.vue';
import Modal from '@/components/common/Modal.vue';
import Input from '@/components/common/Input.vue';

const workflowStore = useWorkflowStore();

const sidebarCollapsed = ref(false);
const searchQuery = ref('');
const selectedStatus = ref('');
const showCreateModal = ref(false);
const creating = ref(false);
const newWorkflow = ref({
  title: '',
  description: '',
});

const loading = computed(() => workflowStore.loading);
const filteredWorkflows = computed(() => workflowStore.filteredWorkflows);
const statusCounts = computed(() => {
  const counts = workflowStore.statusCounts;
  return {
    ...counts,
    total: workflowStore.workflows.length,
  };
});

const toggleSidebar = () => {
  sidebarCollapsed.value = !sidebarCollapsed.value;
};

const handleSearch = (query) => {
  searchQuery.value = query;
  workflowStore.updateFilters({ search: query });
};

const handleFilterChange = () => {
  workflowStore.updateFilters({ status: selectedStatus.value });
};

const openCreateModal = () => {
  showCreateModal.value = true;
  newWorkflow.value = { title: '', description: '' };
};

const createWorkflow = async () => {
  if (!newWorkflow.value.title) return;

  creating.value = true;
  await workflowStore.createWorkflow(newWorkflow.value);
  creating.value = false;
  showCreateModal.value = false;
};

onMounted(async () => {
  await workflowStore.fetchWorkflows();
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
  overflow-x: hidden;
}

.dashboard-content {
  flex: 1;
  padding: $spacing-xl 0;
  animation: fadeIn 0.5s ease-out;
}

.stats-section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: $spacing-lg;
  margin-bottom: $spacing-2xl;
}

.filters-section {
  margin-bottom: $spacing-xl;
}

.filters-header {
  @include flex-between;
  flex-wrap: wrap;
  gap: $spacing-lg;

  h2 {
    margin: 0;
    font-size: $font-size-2xl;
    color: $white;
  }
}

.filters-actions {
  display: flex;
  gap: $spacing-md;
  flex-wrap: wrap;
}

.filter-select {
  padding: $spacing-sm $spacing-lg;
  background: $bg-card;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: $radius-md;
  color: $gray-100;
  font-size: $font-size-sm;
  cursor: pointer;
  transition: all $transition-base;

  &:focus {
    outline: none;
    border-color: $primary;
  }

  option {
    background: $bg-secondary;
  }
}

.workflows-section {
  min-height: 400px;
}

.workflows-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: $spacing-lg;
  animation: fadeIn 0.6s ease-out;
}

.empty-state {
  @include flex-center;
  flex-direction: column;
  gap: $spacing-lg;
  padding: $spacing-3xl;
  text-align: center;
}

.empty-icon {
  font-size: 4rem;
  opacity: 0.5;
}

.modal-form {
  display: flex;
  flex-direction: column;
  gap: $spacing-lg;
}

@include responsive(md) {
  .workflows-grid {
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  }
}
</style>
