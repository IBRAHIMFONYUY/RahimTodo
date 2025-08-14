import { useState, useContext } from 'react';
import TodoContext from '../contextt/todoContect';

const AddTodoForm = () => {
    const { addTodo, stats } = useContext(TodoContext);
    const [text, setText] = useState('');
    const [priority, setPriority] = useState('medium');
    const [category, setCategory] = useState('general');
    const [showAdvanced, setShowAdvanced] = useState(false);

    const categories = ['general', 'work', 'personal', 'shopping', 'health'];

    const handleSubmit = (e) => {
        e.preventDefault();
        if (text.trim()) {
            addTodo(text, priority, category);
            setText('');
            setPriority('medium');
            setCategory('general');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white rounded-xl p-6 shadow-lg mb-6 border border-gray-100">
            <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:flex items-center gap-4">
                    <input
                        type="text"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="What needs to be done?"
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-lg"
                        maxLength={200}
                    />
                    <button
                        type="button"
                        onClick={() => setShowAdvanced(!showAdvanced)}
                        className="px-4 py-3 text-gray-500 hover:text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                        title="Advanced options"
                    >
                        ⚙️
                    </button>
                    <button
                        type="submit"
                        disabled={!text.trim()}
                        className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium md:m-5"
                    >
                        Add Todo
                    </button>
                </div>
                
                {showAdvanced && (
                    <div className="flex space-x-4 pt-4 border-t border-gray-100">
                        <div className="flex-1">
                            <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
                            <select
                                value={priority}
                                onChange={(e) => setPriority(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            >
                                <option value="low">🟢 Low Priority</option>
                                <option value="medium">🟡 Medium Priority</option>
                                <option value="high">🔴 High Priority</option>
                            </select>
                        </div>
                        <div className="flex-1">
                            <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                            <select
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            >
                                {categories.map(cat => (
                                    <option key={cat} value={cat}>
                                        {cat.charAt(0).toUpperCase() + cat.slice(1)}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                )}
                
                <div className="text-sm text-gray-500">
                    {text.length}/200 characters • Double-click any todo to edit
                </div>
            </div>
        </form>
    );
};

export default AddTodoForm;