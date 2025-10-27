import React, {useMemo} from 'react';
import TaskItem from './TaskItem';
import {sortTasks, filterTasks} from '../utils/taskUtils';
import './TaskList.css';

const TaskList=React.memo(function TaskList({tasks, 
    onTaskClick
    ,onUpdateTask,onDeleteTask,filters,sortBy,onToggleStatus
}){
    const processedTasks=useMemo(()=>{
            const filtered=filterTasks(tasks,filters);
        const sorted=sortTasks(filtered,sortBy);
        return sorted;
    },[tasks,filters,sortBy]);
    console.log('Rendering TaskList');
    const listStats=useMemo(()=>{
        const total=processedTasks.length;
        const completed=processedTasks.filter(t=>t.status==='completed').length;
        return{total,completed, remaining: total-completed};
    },[processedTasks]);
    if(processedTasks.length===0){
        return (
            <div className="task-list">
                <h3>No tasks found.</h3>
                <p>Please add some tasks to get started.</p>
            </div>
        );
    }
    return (
        <div className="task-list">
            <div className="task-list-header">
            <h3>Task List</h3>
            <div className="task-list-stats">
                <span>Total: {listStats.total}</span>
                <span>Completed: {listStats.completed}</span>
                <span>Remaining: {listStats.remaining}</span>
            </div>
            </div>
            <div className="task-items">
            {processedTasks.map(task=>(
                <TaskItem key={task.id} task={task} 
                onUpdateTask={onUpdateTask} onDeleteTask={onDeleteTask} 
                onToggleStatus={onToggleStatus} />
            ))}
            </div>
        </div>
    )
});
export default TaskList;    