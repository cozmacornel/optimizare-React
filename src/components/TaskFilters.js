import React from 'react';
import{TASK_STATUS,TASK_PRIORITIES}from '../utils/constants';
import'./TaskFilters.css';
const TaskFilters=React.memo(function TaskFilters({
    filters,sortBy,onFilterChange,onClearFilters,onSortChange
}){
    console.log('Rendering TaskFilters');
    return(
        <div className="task-filters">
            <div className="filters-row">
                <div className="filter-group">
                    <label htmlFor="status-filter">Status:</label>
                    <input
                    id="search"
                    type="text"
                    value={filters.search}
                    onChange={(e) => onFilterChange('search', e.target.value)}
                    placeholder="Cautare..."
                    className="search-input"
                    />
                </div>
                <div className="filter-group">
                    <label htmlFor="status-filter">Status:</label>
                    <select
                    id="status-filter"
                    value={filters.status}
                    onChange={(e) => onFilterChange('status', e.target.value)}
                    >
                        <option value="">All</option>
                        <option value={TASK_STATUS.PENDING}>Pending</option>
                        <option value={TASK_STATUS.IN_PROGRESS}>In Progress</option>
                        <option value={TASK_STATUS.COMPLETED}>Completed</option>
                    </select>
                </div>
                <div className="filter-group">
                    <label htmlFor="priority-filter">Priority:</label>
                    <select
                    id="priority-filter"
                    value={filters.priority}
                    onChange={(e) => onFilterChange('priority', e.target.value)}
                    >
                        <option value="">All</option>
                        <option value={TASK_PRIORITIES.LOW}>Low</option>
                        <option value={TASK_PRIORITIES.MEDIUM}>Medium</option>
                        <option value={TASK_PRIORITIES.HIGH}>High</option>
                    </select>
                </div>
                <div className="filter-group">
                    <label htmlFor="sort-by">Sort By:</label>
                    <select
                    id="sort-by"
                    value={sortBy}
                    onChange={(e) => onSortChange(e.target.value)}
                    >
                        <option value="date">Date</option>
                        <option value="priority">Priority</option>
                        <option value="alphabetical">Alphabetical</option>
                    </select>
                </div>
                <button className="btn btn-secondary" title="Clear Filters" onClick={onClearFilters}>
                    Clear Filters</button>
            </div>
        </div>
    )
});
export default TaskFilters;