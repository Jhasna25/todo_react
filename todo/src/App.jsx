import { useState } from 'react';
import './App.css';

export default function TodoList() {
  // State to store the array of todos
  // Each todo is an object: { id, text, completed }
  const [todos, setTodos] = useState([]);
  
  // State to store the input value
  const [inputValue, setInputValue] = useState('');

  // Handler to add a new todo
  const addTodo = () => {
    // Don't add if input is empty
    if (inputValue.trim() === '') return;
    
    // Create new todo object
    const newTodo = {
      id: Date.now(), 
      text: inputValue,
      completed: false
    };
    
    // Add new todo to the array
    setTodos([...todos, newTodo]);
    
    // Clear the input field
    setInputValue('');
  };

  // Handler to delete a todo by id
  const deleteTodo = (id) => {
    // Filter out the todo with the matching id
    const updatedTodos = todos.filter(todo => todo.id !== id);
    setTodos(updatedTodos);
  };

  // Handler to toggle complete/incomplete status
  const toggleComplete = (id) => {
    // Map through todos and toggle the one with matching id
    const updatedTodos = todos.map(todo => {
      if (todo.id === id) {
        return { ...todo, completed: !todo.completed };
      }
      return todo;
    });
    setTodos(updatedTodos);
  };

  // Handler for Enter key press in input
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTodo();
    }
  };

  return (
    <div className="todo-container">
      <div className="todo-card">
        <h1 className="todo-title">My Todo List</h1>
        
        {/* Input section */}
        <div className="input-section">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Enter a new todo..."
            className="todo-input"
          />
          <button onClick={addTodo} className="btn-add">
            Add
          </button>
        </div>

        {/* Todo list */}
        <div className="todo-list">
          {todos.length === 0 ? (
            <p className="empty-message">No todos yet. Add one to get started!</p>
          ) : (
            todos.map(todo => (
              <div key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                
                {/* Checkbox to toggle complete */}
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleComplete(todo.id)}
                  className="todo-checkbox"
                />
                
                {/* Todo text */}
                <span className="todo-text">{todo.text}</span>
                
                {/* Delete button */}
                <button 
                  onClick={() => deleteTodo(todo.id)} 
                  className="btn-delete"
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>

        {/* Todo stats */}
        {todos.length > 0 && (
          <div className="todo-stats">
            <p>Total: {todos.length}</p>
            <p>Completed: {todos.filter(t => t.completed).length}</p>
            <p>Pending: {todos.filter(t => !t.completed).length}</p>
          </div>
        )}
      </div>
    </div>
  );
}