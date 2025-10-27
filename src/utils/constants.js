export const TASK_PRIORITIES = {
    LOW: 'low',
    MEDIUM: 'medium',
    HIGH: 'high',
    ALL: 'all'
};

export const TASK_STATUS = {
    PENDING: 'pending',
    IN_PROGRESS: 'in_progress',
    COMPLETED: 'completed',
    ALL: 'all'
};

export const SORT_OPTIONS = {
    DATE: 'date',
    PRIORITY: 'priority',
    ALPHABETICAL: 'alphabetical'
};

export const FILTER_TYPES = {
    SEARCH: 'search',
    STATUS: 'status',
    PRIORITY: 'priority'
};

export function generateId() {
    return '_' + Math.random().toString(36).substr(2, 9);
}