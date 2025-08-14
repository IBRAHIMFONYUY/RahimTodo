import { TodoProvider } from './contextt/todoContect';
import AddTodoForm from './components/AddTodoForm';
import TodoStats from './components/TodoStats';
import FilterControls from './components/FilterControls';
import TodoList from './components/TodoList';

const TodoApp = () => {
    return (
        <TodoProvider>
            <div className="container mx-auto px-4 py-8 max-w-6xl">
                <header className="text-center mb-12">
                    <h1 className="text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4">
                        Rahim Advanced TodoList
                    </h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        A feature-rich todo application
                    </p>
                </header>

                <AddTodoForm />
                <TodoStats />
                <FilterControls />
                <TodoList />

                <footer className="mt-16 text-center text-gray-500">
                    <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
                        <h4 className="font-semibold mb-2">🛠️ Technical Features</h4>
                        <p className="text-sm">
                            Custom Hooks • Context API • useReducer • Performance Optimizations • 
                            Local Storage • Debounced Search • Memoization • Advanced Filtering & Sorting
                        </p>
                    </div>
                </footer>
            </div>
        </TodoProvider>
    );
};

export default TodoApp;