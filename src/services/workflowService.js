import apiClient from './api';

/**
 * Workflow Service
 * Handles all workflow-related API calls
 */
class WorkflowService {
    /**
     * Fetch all workflows with optional filters
     * @param {Object} params - Query parameters (page, limit, status, search)
     * @returns {Promise} - Workflows data
     */
    async getWorkflows(params = {}) {
        try {
            // Using JSONPlaceholder posts as mock workflows
            const response = await apiClient.get('/posts', { params });

            // Transform the data to match our workflow structure
            const workflows = response.data.map((post, index) => ({
                id: post.id,
                title: post.title,
                description: post.body,
                status: this.getRandomStatus(),
                priority: this.getRandomPriority(),
                assignee: `User ${post.userId}`,
                createdAt: this.getRandomDate(),
                updatedAt: this.getRandomDate(),
                progress: Math.floor(Math.random() * 100),
                tags: this.getRandomTags(),
            }));

            return {
                data: workflows,
                total: workflows.length,
                page: params.page || 1,
                limit: params.limit || 10,
            };
        } catch (error) {
            console.error('Error fetching workflows:', error);
            throw error;
        }
    }

    /**
     * Fetch a single workflow by ID
     * @param {number} id - Workflow ID
     * @returns {Promise} - Workflow data
     */
    async getWorkflowById(id) {
        try {
            const response = await apiClient.get(`/posts/${id}`);
            const post = response.data;

            // Get comments as workflow activities
            const commentsResponse = await apiClient.get(`/posts/${id}/comments`);

            return {
                id: post.id,
                title: post.title,
                description: post.body,
                status: this.getRandomStatus(),
                priority: this.getRandomPriority(),
                assignee: `User ${post.userId}`,
                createdAt: this.getRandomDate(),
                updatedAt: this.getRandomDate(),
                progress: Math.floor(Math.random() * 100),
                tags: this.getRandomTags(),
                activities: commentsResponse.data.slice(0, 5).map(comment => ({
                    id: comment.id,
                    user: comment.name,
                    action: 'commented',
                    message: comment.body,
                    timestamp: this.getRandomDate(),
                })),
            };
        } catch (error) {
            console.error('Error fetching workflow:', error);
            throw error;
        }
    }

    /**
     * Create a new workflow
     * @param {Object} workflowData - Workflow data
     * @returns {Promise} - Created workflow
     */
    async createWorkflow(workflowData) {
        try {
            const response = await apiClient.post('/posts', workflowData);
            return {
                ...response.data,
                status: 'pending',
                createdAt: new Date().toISOString(),
            };
        } catch (error) {
            console.error('Error creating workflow:', error);
            throw error;
        }
    }

    /**
     * Update a workflow
     * @param {number} id - Workflow ID
     * @param {Object} workflowData - Updated workflow data
     * @returns {Promise} - Updated workflow
     */
    async updateWorkflow(id, workflowData) {
        try {
            const response = await apiClient.put(`/posts/${id}`, workflowData);
            return {
                ...response.data,
                updatedAt: new Date().toISOString(),
            };
        } catch (error) {
            console.error('Error updating workflow:', error);
            throw error;
        }
    }

    /**
     * Delete a workflow
     * @param {number} id - Workflow ID
     * @returns {Promise}
     */
    async deleteWorkflow(id) {
        try {
            await apiClient.delete(`/posts/${id}`);
            return { success: true, id };
        } catch (error) {
            console.error('Error deleting workflow:', error);
            throw error;
        }
    }

    /**
     * Get workflow analytics
     * @returns {Promise} - Analytics data
     */
    async getAnalytics() {
        try {
            const workflows = await this.getWorkflows({ limit: 100 });

            const statusCounts = workflows.data.reduce((acc, workflow) => {
                acc[workflow.status] = (acc[workflow.status] || 0) + 1;
                return acc;
            }, {});

            const priorityCounts = workflows.data.reduce((acc, workflow) => {
                acc[workflow.priority] = (acc[workflow.priority] || 0) + 1;
                return acc;
            }, {});

            return {
                totalWorkflows: workflows.data.length,
                statusDistribution: statusCounts,
                priorityDistribution: priorityCounts,
                averageProgress: workflows.data.reduce((sum, w) => sum + w.progress, 0) / workflows.data.length,
                recentActivity: workflows.data.slice(0, 10),
            };
        } catch (error) {
            console.error('Error fetching analytics:', error);
            throw error;
        }
    }

    // Helper methods for mock data generation
    getRandomStatus() {
        const statuses = ['pending', 'in-progress', 'completed', 'failed'];
        return statuses[Math.floor(Math.random() * statuses.length)];
    }

    getRandomPriority() {
        const priorities = ['low', 'medium', 'high', 'critical'];
        return priorities[Math.floor(Math.random() * priorities.length)];
    }

    getRandomDate() {
        const start = new Date(2024, 0, 1);
        const end = new Date();
        return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime())).toISOString();
    }

    getRandomTags() {
        const allTags = ['frontend', 'backend', 'design', 'testing', 'deployment', 'bug', 'feature'];
        const count = Math.floor(Math.random() * 3) + 1;
        return allTags.sort(() => 0.5 - Math.random()).slice(0, count);
    }
}

export default new WorkflowService();
