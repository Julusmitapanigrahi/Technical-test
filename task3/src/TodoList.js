import React,{Component} from "react";
import TodoForm from "./TodoForm";
import './TodoList.css';    

class TodoList extends Component {
  constructor(props) {
    super(props);   
    this.state = {
      todos: [
        { id: 1, text: 'Learn React' },
      ]
    };
  }

  handleAddTodo = (newTodo) => {
    const newTodoItem = {
      id: Date.now(),
      text: newTodo
    };
    this.setState({ todos: [...this.state.todos, newTodoItem] });
  };

  handleDelete = (id) => {
    const updatedTodos = this.state.todos.filter((item) => item.id !== id);
    this.setState({ todos: updatedTodos });
  }

  render() {
    return (
      <div className="todo-container">
        <h2 className="todo-title">Todo List</h2>
        <TodoForm onAdd={this.handleAddTodo} />
        <ul className="todo-list">
          {this.state.todos.map((todo) => (
            <li
            className="todo-item" 
            key={todo.id}>
              {todo.text}
              <button className="todo-item-button" onClick={() => this.handleDelete(todo.id)}>Delete</button>
            </li>
          ))}
        </ul>
      </div>
    );
  }
}

export default TodoList;
