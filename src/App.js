import React, { useCallback } from 'react';
import {useTaskManager}from './hooks/useTaskManager';
import TaskFilters from './components/TaskFilters';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import TaskStats from './components/TaskStats';
import './App.css';

function App() {
  const{
    tasks,
    filters,
    sortBy,
    isLoading,
    error,
    actions
  }=useTaskManager();
  const handleFilterChange=useCallback((type,value)=>{
    console.log(type,value);
    actions.setFilter(type,value);
  },[actions]);
  const handleClearFilters=useCallback(()=>{
    actions.clearFilters();
  },[actions]);
  const handleSortChange=useCallback((newSortBy)=>{
    actions.setSortBy(newSortBy);
  },[actions]);
  if(isLoading){
    return <div className="App">Loading...</div>;
  }
  if(error){
    return <div className="App">Error: {error.message}</div>;
  }
  return (
    <div className="App">
      <header>
      <h1>Tasks Manager</h1>
      <p>Demonstratie pentru optimizare in React cu useMemo,
        useCallback, React.memo, useReducer</p>
      </header>
      <main className="app-main">
        <div className="app-layout">
          <aside className="app-sidebar">
            <TaskForm onAddTask={actions.addTask}/>
            <TaskStats tasks={tasks}/>
          </aside>
          <section className="app-content">
            <TaskFilters 
              filters={filters}
              sortBy={sortBy}
              onFilterChange={handleFilterChange}
              onClearFilters={handleClearFilters}
              onSortChange={handleSortChange}
            />
            <TaskList tasks={tasks} onUpdateTask={actions.updateTask} 
            onDeleteTask={actions.deleteTask} filters={filters} sortBy={sortBy} 
            onToggleStatus={actions.toggleTaskStatus}/>
          </section>
          <aside className="app-sidebar">
            <h2>About</h2>
            <p>This is a simple task manager application built with React.</p>
            <p>It demonstrates optimization techniques using useMemo, useCallback, React.memo, and useReducer.</p>
            <p>Feel free to add, update, delete, filter, and sort tasks!</p>

          </aside>

        </div>

      </main>
    </div>
  );
}

export default App;


