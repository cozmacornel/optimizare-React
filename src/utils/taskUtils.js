import { TASK_PRIORITIES, TASK_STATUS } from './constants';

export function filterTasks(tasks, filters) {
    if (!tasks || !Array.isArray(tasks)) {
        return [];
    }
    if (!filters) {
        return tasks;
    }
    
    return tasks.filter(task => {
        const matchesSearch = !filters.search || task.title.toLowerCase().includes(filters.search.toLowerCase());
        const matchesStatus = !filters.status || filters.status === TASK_STATUS.ALL || task.status === filters.status;
        const matchesPriority = !filters.priority || filters.priority === TASK_PRIORITIES.ALL || task.priority === filters.priority;
        return matchesSearch && matchesStatus && matchesPriority;
    });
}
export function sortTasks(tasks, sortBy) {
    if (!tasks || !Array.isArray(tasks)) {
        return [];
    }
    
    const sortedTasks = [...tasks];
    switch (sortBy) {
        case 'date':
            sortedTasks.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
            break;
        case 'priority':
            sortedTasks.sort((a, b) => {
                const priorityA = Object.values(TASK_PRIORITIES).indexOf(a.priority);
                const priorityB = Object.values(TASK_PRIORITIES).indexOf(b.priority);
                return priorityB - priorityA;
            });
            break;
        case 'alphabetical':
            sortedTasks.sort((a, b) => a.title.localeCompare(b.title));
            break;
        default:
            break;
    }
    return sortedTasks;
}
export function formateDate(isoString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(isoString).toLocaleDateString(undefined, options);
}
export const calculateTaskStats = (tasks) => {
    // Verificăm dacă tasks este definit și este un array
    if (!tasks || !Array.isArray(tasks)) {
        return {
            total: 0,
            status: {},
            priority: {},
            completionRate: 0,
            completed: 0,
            remaining: 0,
            byPriority: { high: 0, medium: 0, low: 0 }
        };
    }

    const stats = tasks.reduce((acc, task) => {
        acc.total += 1;
        acc.status[task.status] = (acc.status[task.status] || 0) + 1;
        acc.priority[task.priority] = (acc.priority[task.priority] || 0) + 1;
        return acc;
    }, { total: 0, status: {}, priority: {} });
    
    stats.completed = stats.status[TASK_STATUS.COMPLETED] || 0;
    stats.remaining = stats.total - stats.completed;
    stats.completionRate = stats.total > 0 ?
        Math.round((stats.completed / stats.total) * 100) : 0;
    
    // Adăugăm breakdown-ul pentru priorități
    stats.byPriority = {
        high: stats.priority[TASK_PRIORITIES.HIGH] || 0,
        medium: stats.priority[TASK_PRIORITIES.MEDIUM] || 0,
        low: stats.priority[TASK_PRIORITIES.LOW] || 0
    };
    
    return stats;
};