import type { TodoProps } from "../types/todo";

interface TodoSummaryProps {
    todos: TodoProps[];
    deleteAllCompleted: () => void
}

export default function TodoSummary( {todos, deleteAllCompleted} : TodoSummaryProps ){

    const completedTodos = todos.filter( todo => todo.completed )

    return (
        <div className="text-center space-y-2">
            <p className="text-md font-semibold">
                {completedTodos.length}/{todos.length} todos completed
            </p>
            { completedTodos.length > 0 && (
                <button className="text-red-500 hover:underline text-md font-semibold" onClick={deleteAllCompleted}>Delete all completed</button>
            )}
        </div>
    )

}