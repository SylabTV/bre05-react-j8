const TodoItem = (props) => {
  // fonction appelée quand on clique sur le bouton supprimer
  function handleRemove() {
    props.removeTask(props.task);
  }

  // fonction appelée quand on coche / décoche la tâche
  function handleCheck() {
    props.finishTask(props.task);
  }

  // si la tâche est terminée
  if (props.task.done) {
    return (
      <li className="todo-item">
        <input
          type="checkbox"
          id={"task" + props.task.id}
          onChange={handleCheck}
          checked={true}
        />

        <label htmlFor={"task" + props.task.id} className="task-text">
          {props.task.name}
        </label>

        <button className="delete-btn" onClick={handleRemove}>
          &times;
        </button>
      </li>
    );
  }

  // si la tâche n'est pas terminée
  else {
    return (
      <li className="todo-item">
        <input
          type="checkbox"
          id={"task" + props.task.id}
          onChange={handleCheck}
          checked={false}
        />

        <label htmlFor={"task" + props.task.id} className="task-text">
          {props.task.name}
        </label>

        <button className="delete-btn" onClick={handleRemove}>
          &times;
        </button>
      </li>
    );
  }
};

export default TodoItem;
