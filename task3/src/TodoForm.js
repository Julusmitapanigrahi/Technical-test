import React,{Component} from "react";
import './TodoForm.css';
class TodoForm extends Component {
  constructor(props) {
    super(props);
    this.state = {
      newTodo: ''
    };
  }

  handlechange = (event) => {
    this.setState({ newTodo: event.target.value });
  };
 handleSubmit = (event) => {
    event.preventDefault();
    const { newTodo } = this.state;
    if (newTodo.trim() === '') return;
    this.props.onAdd(newTodo);
    this.setState({ newTodo: '' });
  };

  render() {
    return (
      <form className="todo-form" onSubmit={this.handleSubmit}>
        <input
          type="text"
          value={this.state.newTodo}
          onChange={this.handlechange}
          placeholder="Add a new todo"
        />
        <button type="submit">Add</button>
      </form>
    );
  }
}
export default TodoForm;