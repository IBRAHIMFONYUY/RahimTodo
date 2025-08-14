import { useContext } from 'react';
import TodoContext from '../contextt/todoContect';

const TodoStats = () => {
    const { stats } = useContext(TodoContext);
    const circumference = 2 * Math.PI * 45;
    const strokeDashoffset = circumference - (stats.completionRate / 100) * circumference;

    return (
        <div className="bg-white rounded-xl p-6 shadow-lg mb-6 border border-gray-100">
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                 Dashboard & Analytics 📊
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
                    <div className="text-3xl font-bold text-blue-600">{stats.total}</div>
                    <div className="text-sm text-blue-700 font-medium">Total Tasks</div>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-lg">
                    <div className="text-3xl font-bold text-green-600">{stats.completed}</div>
                    <div className="text-sm text-green-700 font-medium">Completed</div>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg">
                    <div className="text-3xl font-bold text-orange-600">{stats.active}</div>
                    <div className="text-sm text-orange-700 font-medium">Active</div>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg">
                    <div className="text-3xl font-bold text-purple-600">{Math.round(stats.completionRate)}%</div>
                    <div className="text-sm text-purple-700 font-medium">Complete</div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="flex items-center justify-center">
                    <div className="relative">
                        <svg className="w-32 h-32 transform -rotate-90">
                            <circle
                                cx="64"
                                cy="64"
                                r="45"
                                stroke="currentColor"
                                strokeWidth="8"
                                fill="transparent"
                                className="text-gray-200"
                            />
                            <circle
                                cx="64"
                                cy="64"
                                r="45"
                                stroke="currentColor"
                                strokeWidth="8"
                                fill="transparent"
                                strokeDasharray={circumference}
                                strokeDashoffset={strokeDashoffset}
                                className="text-indigo-600 progress-ring"
                            />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-2xl font-bold text-gray-800">
                                {Math.round(stats.completionRate)}%
                            </span>
                        </div>
                    </div>
                </div>

                <div className="space-y-4">
                    <div>
                        <h4 className="font-semibold text-gray-700 mb-2">By Priority</h4>
                        <div className="space-y-2">
                            {Object.entries(stats.byPriority).map(([priority, count]) => (
                                <div key={priority} className="flex items-center justify-between">
                                    <span className="text-sm text-gray-600 capitalize">
                                        {priority === 'high' ? '🔴' : priority === 'medium' ? '🟡' : '🟢'} {priority}
                                    </span>
                                    <span className="font-medium">{count}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    
                    <div>
                        <h4 className="font-semibold text-gray-700 mb-2">By Category</h4>
                        <div className="space-y-2">
                            {Object.entries(stats.byCategory).map(([category, count]) => (
                                <div key={category} className="flex items-center justify-between">
                                    <span className="text-sm text-gray-600 capitalize">{category}</span>
                                    <span className="font-medium">{count}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TodoStats;