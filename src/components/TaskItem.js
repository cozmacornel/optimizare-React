import React,{useCallback,useReducer}from 'react';
import{TASK_PRIORITIES,TASK_STATUS}from'../utils/constants';
import'./TaskForm.css';

const TaskItem=React.memo(function TaskForm({
    task,onUpdateTask,onDeleteTask,onToggleStatus
}){
    const handleStatusChange=useCallback(()=>{
        onToggleStatus(task.id);
    },[onToggleStatus,task.id]);
    const handleDelete=useCallback(()=>{
        onDeleteTask(task.id);
    },[onDeleteTask,task.id]);

    const handlePriorityChange=useCallback((e)=>{
        onUpdateTask(task.id,{priority:e.target.value});
    },[onUpdateTask,task.id]);
    const handleTitleChange=useCallback((e)=>{
        onUpdateTask(task.id,{title:e.target.value});
    },[onUpdateTask,task.id]);
    const getPriorityClass=(priority)=>{
        return `task-item-priority-${priority}`;
    }
    const getStatusClass=(status)=>{
        return `task-item-status-${status.replace('_','-').toLowerCase()}`;
    }
    return (
        <div className={`task-item ${getStatusClass(task.status)} ${getPriorityClass(task.priority)}`}>
            <div className="task-item-header">
                <div className="task-title-section">
                    <h4>{task.title}</h4>
                    <span className={`priority-badge ${getPriorityClass(task.priority)}`}>
                    {task.priority==='high'? 'Inalta':
                     task.priority==='medium' ? 'Medie' : 'Scazuta'}
                    </span>
                </div>
                <div className="task-item-actions">
                    <button
                    onClick={handleStatusChange}
                    className={`btn btn-sm ${task.status===TASK_STATUS.COMPLETED ? 'btn-success' : 'btn-secondary'}`}
                >
                    {task.status===TASK_STATUS.COMPLETED ? 'Marcheaza ca nefinalizata' : 'Marcheaza ca finalizata'}
                </button>
                <button onClick={handleDelete} className="btn btn-sm btn-danger">
                    Sterge
                </button>
                </div>
            </div>
            {task.description && <p className="task-item-description">{task.description}</p>}
            <div className="task-controls">
                <div className="task-control-group">
                <label htmlFor="title">Titlu:</label>
                <select value={task.priority} onChange={handlePriorityChange}>
                    <option value={TASK_PRIORITIES.LOW}>Scazuta</option>
                    <option value={TASK_PRIORITIES.MEDIUM}>Medie</option>
                    <option value={TASK_PRIORITIES.HIGH}>Inalta</option>
                </select>
                </div>
                <div className="task-control-group">
                <label htmlFor="title">Prioritate</label>
                <select value={task.priority} onChange={(e)=>onUpdateTask
                    (task.id,{priority:e.target.value})}>
                    <option value={TASK_PRIORITIES.LOW}>Scazuta</option>
                    <option value={TASK_PRIORITIES.MEDIUM}>Medie</option>
                    <option value={TASK_PRIORITIES.HIGH}>Inalta</option>
                </select>
                </div>
            </div>
            <div className="task-meta">
                <span className="task-meta-item">Creat pe: 
                    {new Date(task.createdAt).toLocaleDateString()}</span>
                <span className="task-meta-item">Actualizat pe: 
                    {new Date(task.updatedAt).toLocaleDateString()}</span>
            </div>

        </div>
    )


});
export default TaskItem;   