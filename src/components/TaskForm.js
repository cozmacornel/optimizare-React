import React, { useReducer, useState } from 'react';
import { TASK_PRIORITIES, TASK_STATUS } from '../utils/constants';
import './TaskForm.css';

const initialState = {
    title: '',
    description: '',
    priority: TASK_PRIORITIES.LOW,
    status: TASK_STATUS.PENDING,
    isSubmitting: false,
    errors: {}
};

function reducer(state, action) {
    switch (action.type) {
        case 'SET_FIELD':
            return {...state, [action.field]: action.value, errors: 
                { ...state.errors, [action.field]: '' } };
        case 'SET_ERROR':
            return { ...state, errors: action.payload };
        case 'SET_SUBMITTING':
            return { ...state, isSubmitting: action.value };
        case 'RESET_FORM':
            return initialState;
        default:
            return state;
    }
}

const TaskForm = React.memo(function TaskForm({ onAddTask }) {
    const [state, dispatch] = useReducer(reducer, initialState);
    const handleInputChange=(field) =>(e) =>{
        dispatch({ type: 'SET_FIELD', field: field, value: e.target.value });
    }
    const validateForm = () => {
        const errors = {};
        if (!state.title.trim()) {
            errors.title = 'Title is required';
        } else if (state.title.trim().length < 3) {
            errors.title = 'Title must be at least 3 characters';
        }
        return errors;
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        const errors = validateForm();
        if (Object.keys(errors).length > 0) {
            dispatch({ type: 'SET_ERROR', payload: errors });
            return;
        }
        dispatch({ type: 'SET_SUBMITTING', value: true });
        try {
            await new Promise((resolve) => setTimeout(resolve, 500));
            onAddTask({
                title: state.title,
                description: state.description,
                priority: state.priority,
                status: state.status
            });
            dispatch({ type: 'RESET_FORM' });
        } catch (error) {
            dispatch({ type: 'SET_ERROR', payload: { submit: error.message } });
        } finally {
            dispatch({ type: 'SET_SUBMITTING', value: false });
        }
    };

    return (
        <form className="task-form" onSubmit={handleSubmit}>
            <h2>Add New Task</h2>
            <div className="form-group">
                <label htmlFor="title">Title:</label>
                <input
                    id="title"
                    type="text"
                    value={state.title}
                    onChange={handleInputChange('title')}
                    className={state.errors.title ? "input-error" : ""}
                    placeholder='Introduceti titlul task-ului...'
                    disabled={state.isSubmitting}
                />
                {state.errors.title && <span className="error-text">
                    {state.errors.title}</span>}
            </div>
            <div className="form-group">
                <label htmlFor="description">Description:</label>
                <textarea
                    id="description"
                    value={state.description}
                    onChange={handleInputChange('description')}
                    placeholder='Introduceti descrierea task-ului...'
                    disabled={state.isSubmitting}
                    rows="3"
                />
            </div>
            <div className="form-group">
                <label htmlFor="priority">Priority:</label>
                <select
                    id="priority"
                    value={state.priority}
                    onChange={handleInputChange('priority')}

                    disabled={state.isSubmitting}
                >
                    <option value={TASK_PRIORITIES.LOW}>Low</option>
                    <option value={TASK_PRIORITIES.MEDIUM}>Medium</option>
                    <option value={TASK_PRIORITIES.HIGH}>High</option>
                </select>
            </div>
            <div className="form-group">
                <label htmlFor="status">Status:</label>
                <select
                    id="status"
                    value={state.status}
                    onChange={handleInputChange('status')}
                    disabled={state.isSubmitting}
                >
                    <option value={TASK_STATUS.PENDING}>Pending</option>
                    <option value={TASK_STATUS.IN_PROGRESS}>In Progress</option>
                    <option value={TASK_STATUS.COMPLETED}>Completed</option>
                </select>
            </div>
            <div className="form-group">
            <button type="submit" className="btn btn-primary" disabled={state.isSubmitting}>
                {state.isSubmitting ? 'Submitting...' : 'Submit'}
            </button>
            </div>
        </form>
    );
});

export default TaskForm;
