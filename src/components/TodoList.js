import { useContext } from 'react';
import TodoContext from '../contextt/todoContect';
import TodoItem from './TodoItem';

const TodoList = () => {
    const { todos } = useContext(TodoContext);

    if (todos.length === 0) {
        return (
            <div className="bg-white rounded-xl p-12 shadow-lg text-center border border-gray-100">
                <div className="text-8xl mb-6">📝</div>
                <h3 className="text-2xl font-bold text-gray-700 mb-4">No todos found</h3>
                <p className="text-gray-500 text-lg">
                    Add a new todo above or adjust your search filters
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-2">
            {todos.map((todo, index) => (
                <TodoItem key={todo.id} todo={todo} index={index} />
            ))}
        </div>
    );
};

export default TodoList;