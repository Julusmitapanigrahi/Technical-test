import React,{Component}from 'react';
import './TodoList.css';

class TodoList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      todos: [
        { id: 1, text: 'Learn React' },
        { id: 2, text: 'Build a Todo App' },
      ],
      newTodo: ''
    };
  }

  handlechange = (event) => {
    this.setState({ newTodo: event.target.value });
  };
  handleadd = () => {
    const { newTodo, todos } = this.state;
    if (newTodo.trim() === '') return;
    const newItem = {
      id: Date.now(),
      text: newTodo
    };
    this.setState({
      todos: [...todos, newItem],
      newTodo: ''
    });
  };
  handleDelete = (id) => {
    const updatedTodos = this.state.todos.filter((item) => item.id !== id);
    this.setState({ todos: updatedTodos });
  };
  render() {
    return (
      <div className="todo-container">
        <h1 className="todo-title">Todo List</h1>
        <div className='todo-input'>

          <input
            type="text"
            value={this.state.newTodo}
            onChange={this.handlechange}
            placeholder="Add a new todo"
          />
          <button onClick={this.handleadd}>Add</button>

        </div>
        <ul>
          {this.state.todos.map((item) => (
            <li key={item.id} className='todo-item'>
              <span>{item.text}</span>
              <button onClick={() => this.handleDelete(item.id)}>Delete</button>

            </li>
          ))}
        </ul>
      </div>
    );
  }

}
export default TodoList;