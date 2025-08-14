import { useReducer, useState, useEffect, useCallback, useMemo } from 'react';
import useLocalStorage from './useLocalStorage';
import useDebounce from './useDebounce';

const todoReducer = (state, action) => {
    switch (action.type) {
        case 'ADD_TODO':
            return [action.payload, ...state];
        case 'TOGGLE_TODO':
            return state.map(todo =>
                todo.id === action.payload
                    ? { ...todo, completed: !todo.completed, completedAt: !todo.completed ? new Date().toISOString() : null }
                    : todo
            );
        case 'DELETE_TODO':
            return state.filter(todo => todo.id !== action.payload);
        case 'EDIT_TODO':
            return state.map(todo =>
                todo.id === action.payload.id
                    ? { ...todo, text: action.payload.text, editedAt: new Date().toISOString() }
                    : todo
            );
        case 'CLEAR_COMPLETED':
            return state.filter(todo => !todo.completed);
        case 'SET_TODOS':
            return action.payload;
        case 'BULK_TOGGLE':
            const allCompleted = state.every(todo => todo.completed);
            return state.map(todo => ({ 
                ...todo, 
                completed: !allCompleted,
                completedAt: !allCompleted ? new Date().toISOString() : null
            }));
        default:
            return state;
    }
};

const useTodos = () => {
    const [storedTodos, setStoredTodos] = useLocalStorage('advanced-todos', []);
    const [todos, dispatch] = useReducer(todoReducer, storedTodos);
    const [filter, setFilter] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [sortBy, setSortBy] = useState('created');
    const [selectedCategory, setSelectedCategory] = useState('all');

    const debouncedSearchTerm = useDebounce(searchTerm, 300);

    // Sync with localStorage
    useEffect(() => {
        setStoredTodos(todos);
    }, [todos, setStoredTodos]);

    // Initialize from localStorage
    useEffect(() => {
        if (storedTodos.length > 0) {
            dispatch({ type: 'SET_TODOS', payload: storedTodos });
        }
    }, []); // Empty dependency array to run only once

    const addTodo = useCallback((text, priority = 'medium', category = 'general') => {
        const newTodo = {
            id: Date.now() + Math.random(),
            text: text.trim(),
            completed: false,
            priority,
            category,
            createdAt: new Date().toISOString(),
            editedAt: null,
            completedAt: null,
        };
        dispatch({ type: 'ADD_TODO', payload: newTodo });
    }, []);

    const toggleTodo = useCallback((id) => {
        dispatch({ type: 'TOGGLE_TODO', payload: id });
    }, []);

    const deleteTodo = useCallback((id) => {
        dispatch({ type: 'DELETE_TODO', payload: id });
    }, []);

    const editTodo = useCallback((id, newText) => {
        dispatch({ type: 'EDIT_TODO', payload: { id, text: newText.trim() } });
    }, []);

    const clearCompleted = useCallback(() => {
        dispatch({ type: 'CLEAR_COMPLETED' });
    }, []);

    const bulkToggle = useCallback(() => {
        dispatch({ type: 'BULK_TOGGLE' });
    }, []);

    const filteredAndSortedTodos = useMemo(() => {
        let filtered = todos.filter(todo => {
            const matchesSearch = todo.text.toLowerCase().includes(debouncedSearchTerm.toLowerCase());
            const matchesFilter = 
                filter === 'all' ||
                (filter === 'active' && !todo.completed) ||
                (filter === 'completed' && todo.completed);
            const matchesCategory = selectedCategory === 'all' || todo.category === selectedCategory;
            return matchesSearch && matchesFilter && matchesCategory;
        });

        filtered.sort((a, b) => {
            switch (sortBy) {
                case 'priority':
                    const priorityOrder = { high: 3, medium: 2, low: 1 };
                    return priorityOrder[b.priority] - priorityOrder[a.priority];
                case 'alphabetical':
                    return a.text.localeCompare(b.text);
                case 'completed':
                    return a.completed - b.completed;
                case 'created':
                default:
                    return new Date(b.createdAt) - new Date(a.createdAt);
            }
        });

        return filtered;
    }, [todos, filter, debouncedSearchTerm, selectedCategory, sortBy]);

    const stats = useMemo(() => {
        const total = todos.length;
        const completed = todos.filter(t => t.completed).length;
        const active = total - completed;
        const byPriority = todos.reduce((acc, todo) => {
            acc[todo.priority] = (acc[todo.priority] || 0) + 1;
            return acc;
        }, {});
        const byCategory = todos.reduce((acc, todo) => {
            acc[todo.category] = (acc[todo.category] || 0) + 1;
            return acc;
        }, {});
        const completionRate = total > 0 ? (completed / total) * 100 : 0;
        
        return {
            total,
            completed,
            active,
            completionRate,
            byPriority,
            byCategory,
            categories: Object.keys(byCategory),
        };
    }, [todos]);

    return {
        todos: filteredAndSortedTodos,
        allTodos: todos,
        filter,
        setFilter,
        searchTerm,
        setSearchTerm,
        sortBy,
        setSortBy,
        selectedCategory,
        setSelectedCategory,
        addTodo,
        toggleTodo,
        deleteTodo,
        editTodo,
        clearCompleted,
        bulkToggle,
        stats,
    };
};

export default useTodos;