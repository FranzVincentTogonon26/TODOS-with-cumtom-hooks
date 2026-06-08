import { useState } from "react"

interface AddTofoFromProps {
    onSubmit: ( title: string ) => void
}


export default function AddTodoForm({ onSubmit } : AddTofoFromProps ){

    const [ input, setInput ] = useState("")

    function handleSubmit(e: React.FormEvent<HTMLFormElement> ){
        e.preventDefault()
        if(!input.trim()) return
        onSubmit(input)
        setInput("")
    }

    return (
        <form className="flex" onSubmit={handleSubmit}>
            <input 
                type="text" 
                className="input grow" 
                placeholder="Add to Todo.." 
                value={input}
                onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" className="btn">Add</button>
        </form>
    )
}