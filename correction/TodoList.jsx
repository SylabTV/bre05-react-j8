import TodoItem from "./TodoItem.jsx";

const TodoList = (props) => {
  return (
    <ul className="todo-list">
      {/* on parcourt le tableau de tâches reçu en props */}
      {props.tasks.map((task, index) => (
        <TodoItem
          key={index} // clé unique pour React
          task={task} // une tâche individuelle
          finishTask={props.finishTask} // fonction pour terminer une tâche
          removeTask={props.removeTask} // fonction pour supprimer une tâche
        />
      ))}
    </ul>
  );
};

export default TodoList;
