import { useReducer, useCallback, useEffect } from "react";
import { useLocalStorage } from "./useLocalStorage";
import { generateId, TASK_PRIORITIES, TASK_STATUS } from "../utils/constants";
import './useTaskManager.css';

const initialState = {
    tasks: [],
    filters: {
        search: '',
        status: TASK_STATUS.ALL,
        priority: TASK_PRIORITIES.ALL
    },
    sortBy: 'date',
    isLoading: false,
    error: null
};
function taskReducer(state, action) {
    switch (action.type) {
        case 'SET_TASKS':
            return { ...state, tasks: action.payload };
        case 'ADD_TASK':
            const newTask={
                id: generateId(),
                title: action.payload.title,
                description: action.payload.description || '',
                priority: action.payload.priority || TASK_PRIORITIES.LOW,
                status: action.payload.status || TASK_STATUS.PENDING,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };
            return { ...state, tasks: [newTask, ...state.tasks] };
        case 'UPDATE_TASK':
            return {
                ...state,
                tasks: state.tasks.map(task =>
                    task.id === action.payload.id
                        ? { ...task, ...action.payload.data, updatedAt: new Date().toISOString() }
                        : task
                )
            };
        case 'DELETE_TASK':
            return {
                ...state,
                tasks: state.tasks.filter(task => task.id !== action.payload.id)
            };
        case 'SET_FILTER':
            return {
                ...state,
                filters: {
                    ...state.filters,
                    [action.payload.type]: action.payload.value
                }
            };
        case 'CLEAR_FILTERS':
            return {
                ...state,
                filters: initialState.filters
            };
        case 'SET_SORT':
            return {
                ...state,
                sortBy: action.payload
            };
        case 'SET_LOADING':
            return {
                ...state,
                error: action.payload
            };
        case 'SET_ERROR':
            return {
                ...state,
                error: action.payload
            };
        case 'BULK_UPDATE_STATUS':
            return {
                ...state,
                tasks: state.tasks.map(task =>
                    action.payload.ids.includes(task.id)
                        ? { ...task, status: action.payload.status, updatedAt: new Date().toISOString() }
                        : task
                )
            };
        default:
            return state;
    }
}
export function useTaskManager() {
    const [state, dispatch] = useReducer(taskReducer, initialState);
    const [storedTasks, setStoredTasks] = useLocalStorage('tasks', []);
    useEffect(() => {
        if (storedTasks.length > 0 && state.tasks.length === 0) {
            console.log('Restoring tasks from local storage');
            dispatch({ type: 'SET_TASKS', payload: storedTasks });
        }
    }, [storedTasks, state.tasks.length, dispatch]);
    useEffect(() => {
        if (state.tasks.length > 0) {
            console.log('Saving tasks to local storage');
            setStoredTasks(state.tasks);
        }
    }, [state.tasks, setStoredTasks]);
    const actions = {
        addTask: useCallback((task) => {
            dispatch({ type: 'ADD_TASK', payload: task });
        }, []),
        updateTask: useCallback((id, data) => {
            dispatch({ type: 'UPDATE_TASK', payload: { id, data } });
        }, []),
        deleteTask: useCallback((id) => {
            dispatch({ type: 'DELETE_TASK', payload: { id } });
        }, []),
        setFilter: useCallback((type, value) => {
            dispatch({ type: 'SET_FILTER', payload: { type, value } });
        }, []),
        clearFilters: useCallback(() => {
            dispatch({ type: 'CLEAR_FILTERS' });
        }, []),
        setSortBy: useCallback((sortBy) => {
            dispatch({ type: 'SET_SORT', payload: sortBy });
        }, []),
        toggleTaskStatus: useCallback((id) => {
            const task = state.tasks.find(t => t.id === id);
            if (task) {
                const newStatus = task.status === TASK_STATUS.COMPLETED ? TASK_STATUS.PENDING : TASK_STATUS.COMPLETED;
                dispatch({ type: 'UPDATE_TASK', payload: { id, data: { status: newStatus } } });
            }
        }, [state.tasks]),
        bulkUpdateStatus: useCallback((ids, status) => {
            dispatch({ type: 'BULK_UPDATE_STATUS', payload: { ids, status } });
        }, [])
    };
    return { 
        ...state, actions };
}