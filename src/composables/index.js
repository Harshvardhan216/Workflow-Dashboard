import { ref, computed, onMounted, onUnmounted } from 'vue';

/**
 * Composable for debounced search functionality
 * @param {Function} callback - Function to call after debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {Object} - { searchQuery, debouncedSearch }
 */
export function useDebounce(callback, delay = 300) {
    const searchQuery = ref('');
    let timeout = null;

    const debouncedSearch = (value) => {
        searchQuery.value = value;
        clearTimeout(timeout);
        timeout = setTimeout(() => {
            callback(value);
        }, delay);
    };

    onUnmounted(() => {
        clearTimeout(timeout);
    });

    return {
        searchQuery,
        debouncedSearch,
    };
}

/**
 * Composable for pagination
 * @param {number} initialPage - Initial page number
 * @param {number} itemsPerPage - Items per page
 * @returns {Object} - Pagination state and methods
 */
export function usePagination(initialPage = 1, itemsPerPage = 12) {
    const currentPage = ref(initialPage);
    const perPage = ref(itemsPerPage);
    const total = ref(0);

    const totalPages = computed(() => Math.ceil(total.value / perPage.value));
    const hasNextPage = computed(() => currentPage.value < totalPages.value);
    const hasPrevPage = computed(() => currentPage.value > 1);

    const nextPage = () => {
        if (hasNextPage.value) {
            currentPage.value++;
        }
    };

    const prevPage = () => {
        if (hasPrevPage.value) {
            currentPage.value--;
        }
    };

    const goToPage = (page) => {
        if (page >= 1 && page <= totalPages.value) {
            currentPage.value = page;
        }
    };

    const reset = () => {
        currentPage.value = initialPage;
    };

    return {
        currentPage,
        perPage,
        total,
        totalPages,
        hasNextPage,
        hasPrevPage,
        nextPage,
        prevPage,
        goToPage,
        reset,
    };
}

/**
 * Composable for loading state
 * @returns {Object} - Loading state and methods
 */
export function useLoading() {
    const loading = ref(false);

    const startLoading = () => {
        loading.value = true;
    };

    const stopLoading = () => {
        loading.value = false;
    };

    const withLoading = async (callback) => {
        startLoading();
        try {
            return await callback();
        } finally {
            stopLoading();
        }
    };

    return {
        loading,
        startLoading,
        stopLoading,
        withLoading,
    };
}

/**
 * Composable for window resize detection
 * @returns {Object} - Window dimensions
 */
export function useWindowSize() {
    const width = ref(window.innerWidth);
    const height = ref(window.innerHeight);

    const update = () => {
        width.value = window.innerWidth;
        height.value = window.innerHeight;
    };

    onMounted(() => {
        window.addEventListener('resize', update);
    });

    onUnmounted(() => {
        window.removeEventListener('resize', update);
    });

    return {
        width,
        height,
    };
}

/**
 * Composable for click outside detection
 * @param {Function} callback - Function to call when clicked outside
 * @returns {Object} - Element ref
 */
export function useClickOutside(callback) {
    const elementRef = ref(null);

    const handleClick = (event) => {
        if (elementRef.value && !elementRef.value.contains(event.target)) {
            callback();
        }
    };

    onMounted(() => {
        document.addEventListener('click', handleClick);
    });

    onUnmounted(() => {
        document.removeEventListener('click', handleClick);
    });

    return {
        elementRef,
    };
}
