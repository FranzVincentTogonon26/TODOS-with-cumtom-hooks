import { Trash2 } from "lucide-react";
import type { TodoProps } from "../types/todo"

interface TodoItemProps {
    todo: TodoProps;
    onCompletedChange: ( id: number, completed: boolean ) => void;
    onDelete: ( id: number ) => void
}

export default function TodoItem({ todo, onCompletedChange, onDelete } : TodoItemProps){
    return (
        <div className="flex items-center gap-1">
            <label className="flex items-center gap-2 border rounded-md p-2 border-gray-400 hover:bg-slate-100/10 grow">
                <input 
                    type="checkbox" 
                    checked={todo.completed} 
                    onChange={(e) => onCompletedChange(todo.id, e.target.checked) } 
                    className="checkbox checkbox-success" 
                />
                <span className={ todo.completed ? "line-through text-gray-400" : "text-white" }>
                    {todo.title}
                </span>
            </label>
            <button className="p-2" onClick={ () => onDelete(todo.id) }><Trash2 size={20} className="text-gray-500" /></button>
        </div>
    )
}