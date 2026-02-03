import "./todo-item.style.css";
import { IconPencil, IconTrash } from "../icons";
import { use } from "react";
import TodoContext from "../TodoProvider/TodoContext";

export function ToDoItem({ item }) {
  const styles = ["todo-item"];
  const { updateItem, deleteItem, openDialog } = use(TodoContext);

  if (item.completed) {
    styles.push("completed");
  }

  return (
    <li className={styles.join(" ")}>
      <p className="date">
        {new Date(item.createdAt).toLocaleDateString("pt-BR")}
      </p>
      <div className="details">
        <input
          type="checkbox"
          className="checkbox"
          onChange={() => updateItem(item.id, null, !item.completed)}
          checked={item.completed}
        />
        <p className="description">{item.description}</p>
        <div className="actions">
          <button className="btn" onClick={() => deleteItem(item.id)}>
            <IconTrash />
          </button>
          <button className="btn" onClick={() => openDialog(item)}>
            <IconPencil />
          </button>
        </div>
      </div>
    </li>
  );
}
