import { useState } from "react";
import { useEffect } from "react";

export default function ToDoList () {
    const [toDo, setToDo] = useState( () => {
        return JSON.parse( localStorage.getItem( "toDo" ) ) || []
    } );
    const [newTask, setNewTask] = useState( "" );


    function handleOnChange ( e ) {
        setNewTask( e.target.value )
    }

    useEffect( () => {
        localStorage.setItem( "toDo", JSON.stringify( toDo ) );
    }, [toDo] );


    useEffect( () => {
        const savedTasks = JSON.parse( localStorage.getItem( "toDo" ) ) || [];
        setToDo( savedTasks );

    }, [] );

    function handleSubmit ( e ) {

        e.preventDefault();

        if ( newTask.trim() === "" ) {
            return;
        }
        console.log( "mete tarea" )
        setToDo( [...toDo, { id: Date.now(), text: newTask, completed: false }] );
        setNewTask( "" );
    }

    function handleDelete ( id ) {
        const tarea = toDo.find( t => t.id === id );
        if ( !tarea ) return;
        if ( !confirm( `¿Eliminar "${tarea.text}"?` ) ) return;
        setToDo( oldTasks => oldTasks.filter( ts => ts.id != id ) )
    }

    function toggleCompleted ( id ) {
        setToDo( previous => previous.map( t => t.id === id ? { ...t, completed: !t.completed } : t ) )

    }

    return (
        <div>
            <h1>Tasks</h1>
            <form onSubmit={handleSubmit}>
                <input type="text" value={newTask} onChange={handleOnChange} placeholder="Enter Task:" />
                <button>Add Task</button>

            </form>

            <ul>
                {toDo.map( ( td ) => (
                    <li key={td.id} style={{ display: "flex", gap: 8, alignItems: "center" }}>
                        <span style={{ flex: 1, textDecoration: td.completed ? "line-through" : "none" }}>{td.text}</span>

                        <button
                            type="button"
                            onClick={() => handleDelete( td.id )}
                            aria-label={`Eliminar ${td.text}`}
                        >
                            Eliminar {td.text}
                        </button>
                        <label className="switch">
                            <input type="checkbox" onClick={() => toggleCompleted( td.id )} />
                            <span className="slider" ></span>
                        </label>
                    </li>
                ) )}
            </ul>
        </div>
    );
}