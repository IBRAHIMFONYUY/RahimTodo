import { useState, useEffect, useRef, useContext, memo, useCallback } from 'react';
import TodoContext from '../contextt/todoContect';
import HighlightText from './HighlightText';

const TodoItem = memo(({ todo, index }) => {
    const { toggleTodo, deleteTodo, editTodo, searchTerm } = useContext(TodoContext);
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(todo.text);
    const [isDeleting, setIsDeleting] = useState(false);
    const editInputRef = useRef(null);

    useEffect(() => {
        if (isEditing && editInputRef.current) {
            editInputRef.current.focus();
            editInputRef.current.select();
        }
    }, [isEditing]);

    const handleEdit = useCallback(() => {
        if (editText.trim() && editText.trim() !== todo.text) {
            editTodo(todo.id, editText);
        }
        setIsEditing(false);
        setEditText(todo.text);
    }, [editText, editTodo, todo.id, todo.text]);

    const handleDelete = useCallback(() => {
        setIsDeleting(true);
        setTimeout(() => deleteTodo(todo.id), 300);
    }, [deleteTodo, todo.id]);

    const handleKeyPress = useCallback((e) => {
        if (e.key === 'Enter') {
            handleEdit();
        } else if (e.key === 'Escape') {
            setEditText(todo.text);
            setIsEditing(false);
        }
    }, [handleEdit, todo.text]);

    const priorityColors = {
        high: 'border-red-200 bg-red-50',
        medium: 'border-yellow-200 bg-yellow-50',
        low: 'border-green-200 bg-green-50'
    };

    const priorityIcons = {
        high: '🔴',
        medium: '🟡',
        low: '🟢'
    };

    const categoryColors = {
        work: 'bg-blue-100 text-blue-800',
        personal: 'bg-purple-100 text-purple-800',
        shopping: 'bg-green-100 text-green-800',
        health: 'bg-red-100 text-red-800',
        general: 'bg-gray-100 text-gray-800'
    };

    return (
        <div 
            className={`todo-item relative ${isDeleting ? 'slide-out' : 'slide-in'} bg-white rounded-xl p-4 mb-3 shadow-sm border-2 ${priorityColors[todo.priority]} transition-all duration-300`}
            style={{ animationDelay: `${index * 50}ms` }}
        >
            <div className={`priority-indicator priority-${todo.priority}`}></div>
            
            <div className="flex items-start justify-between">
                <div className="flex items-start flex-1 min-w-0">
                    <input
                        type="checkbox"
                        checked={todo.completed}
                        onChange={() => toggleTodo(todo.id)}
                        className="mt-1 mr-3 h-5 w-5 text-indigo-600 rounded focus:ring-indigo-500 flex-shrink-0"
                    />
                    
                    <div className="flex-1 min-w-0">
                        {isEditing ? (
                            <input
                                ref={editInputRef}
                                type="text"
                                value={editText}
                                onChange={(e) => setEditText(e.target.value)}
                                onBlur={handleEdit}
                                onKeyDown={handleKeyPress}
                                className="w-full px-3 py-2 border border-indigo-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                            />
                        ) : (
                            <div
                                className={`cursor-pointer ${todo.completed ? 'completed-todo' : ''}`}
                                onDoubleClick={() => setIsEditing(true)}
                            >
                                <div className="font-medium text-gray-900 break-words">
                                    <HighlightText text={todo.text} searchTerm={searchTerm} />
                                </div>
                                <div className="flex items-center mt-2 space-x-2">
                                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${categoryColors[todo.category] || categoryColors.general}`}>
                                        {todo.category}
                                    </span>
                                    <span className="text-xs text-gray-500">
                                        {priorityIcons[todo.priority]} {todo.priority}
                                    </span>
                                    <span className="text-xs text-gray-400">
                                        {new Date(todo.createdAt).toLocaleDateString()}
                                    </span>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
                
                <div className="flex items-center space-x-1 ml-4 flex-shrink-0">
                    <button
                        onClick={() => setIsEditing(true)}
                        className="p-2 text-blue-500 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Edit todo"
                    >
                        ✏️
                    </button>
                    <button
                        onClick={handleDelete}
                        className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete todo"
                    >
                        🗑️
                    </button>
                </div>
            </div>
        </div>
    );
});

export default TodoItem;