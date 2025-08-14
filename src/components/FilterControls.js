import { useContext, useState } from 'react';
import TodoContext from '../contextt/todoContect';

const FilterControls = () => {
    const { 
        filter, setFilter, searchTerm, setSearchTerm, sortBy, setSortBy,
        selectedCategory, setSelectedCategory, clearCompleted, bulkToggle, stats 
    } = useContext(TodoContext);

    const filterOptions = [
        { key: 'all', label: 'All Tasks', count: stats.total, icon: '📋' },
        { key: 'active', label: 'Active', count: stats.active, icon: '⏳' },
        { key: 'completed', label: 'Completed', count: stats.completed, icon: '✅' },
    ];

    const sortOptions = [
        { key: 'created', label: 'Date Created' },
        { key: 'priority', label: 'Priority' },
        { key: 'alphabetical', label: 'Alphabetical' },
        { key: 'completed', label: 'Completion Status' },
    ];
    

    return (
        <div className="bg-white rounded-xl p-6 shadow-lg mb-6 border border-gray-100">
            <div className="space-y-4">
                
                <div className="relative">
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search todos..."
                        className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <span className="text-gray-400">🔍</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:flex justify-between gap-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                        {filterOptions.map(({ key, label, count, icon }) => (
                            <button
                                key={key}
                                onClick={() => setFilter(key)}
                                className={`px-4 py-2 rounded-lg transition-all font-medium ${
                                    filter === key
                                        ? 'bg-indigo-600 text-white shadow-md'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                }`}
                            >
                                {icon} {label} ({count})
                            </button>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 lg:flex gap-4">
                        {stats.total > 0 && (
                            <button
                                onClick={bulkToggle}
                                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium w-full"
                                title="Toggle all todos"
                            >
                                Toggle All
                            </button>
                        )}
                        {stats.completed > 0 && (
                            <button
                                onClick={clearCompleted}
                                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-medium w-full"
                            >
                                Clear Completed ({stats.completed})
                            </button>
                        )}
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                    <div className="flex items-center space-x-2">
                        <label className="text-sm font-medium text-gray-700">Sort by:</label>
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        >
                            {sortOptions.map(({ key, label }) => (
                                <option key={key} value={key}>{label}</option>
                            ))}
                        </select>
                    </div>

                    <div className="flex items-center space-x-2">
                        <label className="text-sm font-medium text-gray-700">Category:</label>
                        <select
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        >
                            <option value="all">All Categories</option>
                            {stats.categories.map(category => (
                                <option key={category} value={category}>
                                    {category.charAt(0).toUpperCase() + category.slice(1)} ({stats.byCategory[category]})
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FilterControls;