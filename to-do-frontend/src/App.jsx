import { useState, useEffect } from 'react'
import './index.css'
import 'bootstrap-icons/font/bootstrap-icons.css';


function App() {
  const [task, setTask] = useState('')
  const [todos, setTodos] = useState([])
  const URL = 'http://localhost:5000/todos'

  useEffect(() => {
    fetch(URL)
    .then(res => res.json())
    .then(data => setTodos(data))}, [])

  const addTodo = (e) => {
    e.preventDefault()
    fetch(URL, {
      method: 'POST',
      headers: {'content-type': 'application/json'},
      body: JSON.stringify( { task, completed: false})
    }).then(res => res.json())
    .then(newTodo => setTodos([...todos, newTodo]))
    setTask('')
  }

  const deleteTodo = (id) => {
    fetch(`${URL}/${id}`, {
      method: "DELETE"})
      .then(() => setTodos(todos.filter(t => t.id !== id)))
  }

  const changeCompletion = (id, completed) => {
    fetch(`${URL}/${id}`, {
      method: "PATCH",
      headers: {'content-type': 'application/json'},
      body: JSON.stringify({ completed })
      })
    .then(() => setTodos(prev => prev.map(t => (t.id == id) ? {...t, completed} : t)))
  }

  return (
    <div className="app-container">
      <h1>To-Do List</h1>
      <form onSubmit={addTodo}>
        <div className="add-todo-row">
          <input
            value={task}
            type="text"
            onChange={(e) => setTask(e.target.value)}
            placeholder="Enter an item..."
          />
          <button type="submit" className="icon-button p-0 border-0 bg-transparent">
            <i className="bi bi-plus-circle-fill leading-none" />
          </button>
        </div>
      </form>
      <ul>{todos.map(t => (
        <li>
          <div className="todo-item btn p-0 border-0 bg-transparent">
            <span className={t.completed ? "completed" : "not-completed"} onClick={() => changeCompletion(t.id, !t.completed)}> {t.completed ? "✓" : "✗"} </span>
            <span>{t.task}</span>
            <span className="delete-button" onClick={() => deleteTodo(t.id)}>
              <i className="bi bi-trash3-fill" style={{ verticalAlign: 'middle' }} />
            </span>
          </div>
        </li>))}
      </ul>
    </div>
  )
}

export default App
