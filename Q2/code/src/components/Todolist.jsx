import { useContext } from "react";
import { TodoContext } from "../context/TodoContext";
import TodoItem from "./Todoitem"

const TodoList = () => {
  const { todos } = useContext(TodoContext);

  return (
    <>
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </>
  );
};

export default TodoList;
