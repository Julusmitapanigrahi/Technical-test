import React,{useState}from 'react';
import './TodoListUseState.css';

const TodoListUseState = () => {
  const initialTodos = [
    { id: 1, text: 'Learn React' },
    { id: 2, text: 'Build a Todo App' },
  ];

  const [todos, setTodos] = useState(initialTodos);
  const [newTodo, setNewTodo] = useState('');

  const addTodo = () => {
    if (newTodo.trim()) {
      const newTodoItem = {
        id: Date.now(),
        text: newTodo,
      };
      setTodos([...todos, newTodoItem]);
      setNewTodo('');
    }
  };

  const deleteTodo = (id) => {
    const updatedTodos = todos.filter(todo => todo.id !== id);
    setTodos(updatedTodos);
  }

  return (
    <div className="todo-container">
      <h1 className="todo-title">Todo List</h1>
      <div className='todo-input'>

        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Add a new todo"
        />
        <button onClick={addTodo}>Add</button>
        <button onClick={() => deleteTodo(todos.length && todos[todos.length - 1].id)}>Delete Last</button>

      </div>
      <ul>
        {todos.map(todo => (
          <li key={todo.id} className='todo-item'>
            <span>{todo.text}</span>
            <button onClick={() => deleteTodo(todo.id)}>Delete</button>
           
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoListUseState;