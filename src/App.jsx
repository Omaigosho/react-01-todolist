import { useState } from 'react'
import ToDoList from './components/ToDoList'
import './App.css'

function App () {

  return (
    <>
      <main style={{ maxWidth: 480, margin: "1.5in auto", fontFamily: "system-ui" }}>
        <h1> ToDo List</h1>
        <ToDoList />
      </main>
    </>
  )
}

export default App
