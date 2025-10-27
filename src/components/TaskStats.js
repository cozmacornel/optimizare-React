import React, {useMemo} from 'react';
import'./TaskStats.css';
import {calculateTaskStats} from '../utils/taskUtils';
const TaskStats=React.memo(function TaskStats({tasks}){
    const stats=useMemo(()=>calculateTaskStats(tasks),[tasks]);
    const additionalStats=useMemo(()=>{
        const today=new Date();
        const todayStr=today.toISOString().split('T')[0];
        return{
            addedToday: tasks.filter(t=>new Date(t.createdAt).toISOString()
            .split('T')[0]===todayStr).length,
            completedToday: tasks.filter(t=>{
                const completedDate=t.completedAt?new Date(t.completedAt).toISOString()
                .split('T')[0]:null;
                return t.status==='completed'&&completedDate===todayStr;
            }).length
        };
    },[tasks]);
    if(stats.total===0){
        return(
            <div className="task-stats">
                <h3>Task Statistics</h3>
                <p>No tasks available.</p>
            </div>
        );
    }
    return(
        <div className="task-stats">
            <h3>Statistici Task-uri</h3>
            <div className="stats-grid">
                <div className="stat-item">
                    <span className="stat-label">Total:</span>
                    <span className="stat-value">{stats.total}</span>
                </div>
                <div className="stat-item">
                    <span className="stat-label">Finalizate:</span>
                    <span className="stat-value">{stats.completed}</span>
                </div>
                <div className="stat-item">
                    <span className="stat-label">Rămase:</span>
                    <span className="stat-value">{stats.remaining}</span>
                </div>
                <div className="stat-item">
                    <span className="stat-label">Adăugate astăzi:</span>
                    <span className="stat-value">{additionalStats.addedToday}</span>
                </div>
                <div className="stat-item">
                    <span className="stat-label">Finalizate astăzi:</span>
                    <span className="stat-value">{additionalStats.completedToday}</span>
                </div>
            </div>
            <div className="priority-breakdown">
                <h4>Prioritati:</h4>
                <div>
                    <span className="stat-label">Înaltă:</span>
                    <span className="stat-value">{stats.byPriority.high}</span>
                    <span className='priority-stat medium'>Medie: {stats.byPriority.medium}</span>
                    <span className='priority-stat low'>Scăzută: {stats.byPriority.low}</span>

                </div>
            </div>
            <div className="daily-stats">
                <h4>Adugate astazi:<span>{additionalStats.addedToday}</span></h4>
                <h4>Finalizate astazi:<span>{additionalStats.completedToday}</span></h4>
            </div>
        </div>
    )
});
export default TaskStats;


        
    
