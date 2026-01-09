import { defineStore } from 'pinia';
import workflowService from '@/services/workflowService';

export const useWorkflowStore = defineStore('workflow', {
    state: () => ({
        workflows: [],
        currentWorkflow: null,
        analytics: null,
        loading: false,
        error: null,
        filters: {
            status: '',
            search: '',
            page: 1,
            limit: 12,
        },
        total: 0,
    }),

    getters: {
        /**
         * Get filtered workflows based on current filters
         */
        filteredWorkflows: (state) => {
            let filtered = [...state.workflows];

            // Filter by status
            if (state.filters.status) {
                filtered = filtered.filter(w => w.status === state.filters.status);
            }

            // Filter by search query
            if (state.filters.search) {
                const query = state.filters.search.toLowerCase();
                filtered = filtered.filter(w =>
                    w.title.toLowerCase().includes(query) ||
                    w.description.toLowerCase().includes(query) ||
                    w.tags.some(tag => tag.toLowerCase().includes(query))
                );
            }

            return filtered;
        },

        /**
         * Get workflows by status
         */
        workflowsByStatus: (state) => (status) => {
            return state.workflows.filter(w => w.status === status);
        },

        /**
         * Get total count by status
         */
        statusCounts: (state) => {
            return state.workflows.reduce((acc, workflow) => {
                acc[workflow.status] = (acc[workflow.status] || 0) + 1;
                return acc;
            }, {});
        },

        /**
         * Get recent workflows (last 5)
         */
        recentWorkflows: (state) => {
            return [...state.workflows]
                .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
                .slice(0, 5);
        },

        /**
         * Check if there are more pages
         */
        hasMorePages: (state) => {
            return state.workflows.length < state.total;
        },
    },

    actions: {
        /**
         * Fetch all workflows
         */
        async fetchWorkflows(params = {}) {
            this.loading = true;
            this.error = null;

            try {
                const response = await workflowService.getWorkflows({
                    ...this.filters,
                    ...params,
                });

                this.workflows = response.data;
                this.total = response.total;
                return { success: true };
            } catch (error) {
                this.error = error.message || 'Failed to fetch workflows';
                return { success: false, error: this.error };
            } finally {
                this.loading = false;
            }
        },

        /**
         * Fetch a single workflow by ID
         */
        async fetchWorkflowById(id) {
            this.loading = true;
            this.error = null;

            try {
                const workflow = await workflowService.getWorkflowById(id);
                this.currentWorkflow = workflow;
                return { success: true, data: workflow };
            } catch (error) {
                this.error = error.message || 'Failed to fetch workflow';
                return { success: false, error: this.error };
            } finally {
                this.loading = false;
            }
        },

        /**
         * Create a new workflow
         */
        async createWorkflow(workflowData) {
            this.loading = true;
            this.error = null;

            try {
                const workflow = await workflowService.createWorkflow(workflowData);
                this.workflows.unshift(workflow);
                return { success: true, data: workflow };
            } catch (error) {
                this.error = error.message || 'Failed to create workflow';
                return { success: false, error: this.error };
            } finally {
                this.loading = false;
            }
        },

        /**
         * Update a workflow
         */
        async updateWorkflow(id, workflowData) {
            this.loading = true;
            this.error = null;

            try {
                const workflow = await workflowService.updateWorkflow(id, workflowData);
                const index = this.workflows.findIndex(w => w.id === id);
                if (index !== -1) {
                    this.workflows[index] = { ...this.workflows[index], ...workflow };
                }
                return { success: true, data: workflow };
            } catch (error) {
                this.error = error.message || 'Failed to update workflow';
                return { success: false, error: this.error };
            } finally {
                this.loading = false;
            }
        },

        /**
         * Delete a workflow
         */
        async deleteWorkflow(id) {
            this.loading = true;
            this.error = null;

            try {
                await workflowService.deleteWorkflow(id);
                this.workflows = this.workflows.filter(w => w.id !== id);
                return { success: true };
            } catch (error) {
                this.error = error.message || 'Failed to delete workflow';
                return { success: false, error: this.error };
            } finally {
                this.loading = false;
            }
        },

        /**
         * Fetch analytics data
         */
        async fetchAnalytics() {
            this.loading = true;
            this.error = null;

            try {
                const analytics = await workflowService.getAnalytics();
                this.analytics = analytics;
                return { success: true, data: analytics };
            } catch (error) {
                this.error = error.message || 'Failed to fetch analytics';
                return { success: false, error: this.error };
            } finally {
                this.loading = false;
            }
        },

        /**
         * Update filters
         */
        updateFilters(newFilters) {
            this.filters = { ...this.filters, ...newFilters };
        },

        /**
         * Reset filters
         */
        resetFilters() {
            this.filters = {
                status: '',
                search: '',
                page: 1,
                limit: 12,
            };
        },

        /**
         * Clear error
         */
        clearError() {
            this.error = null;
        },
    },
});
