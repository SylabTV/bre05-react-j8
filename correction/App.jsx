import { useReducer } from "react";

import TodoForm from "./TodoForm.jsx";
import TodoList from "./TodoList.jsx";
import listReducer from "./listReducer.js";
import "./App.css";

function App() {
  // useReducer gère le state global de l'application
  // state contient les données, dispatch sert à envoyer des actions au reducer
  const [state, dispatch] = useReducer(listReducer, { tasks: [] });

  // fonction appelée quand on ajoute une tâche
  // elle envoie une action au reducer
  function addTask(task) {
    dispatch({ type: "add_task", task: task });
  }

  // fonction pour marquer une tâche comme terminée
  function finishTask(task) {
    dispatch({ type: "finish_task", task: task });
  }

  // fonction pour supprimer une tâche
  function removeTask(task) {
    dispatch({ type: "remove_task", task: task });
  }

  return (
    <div className="todo-container">
      <h1>Ma Liste</h1>

      {/* composant formulaire, il sert à ajouter une tâche */}
      <TodoForm addTask={addTask} />

      {/* composant liste, il affiche les tâches */}
      {/* on lui passe les données et les actions en props */}
      <TodoList
        tasks={state.tasks}
        finishTask={finishTask}
        removeTask={removeTask}
      />
    </div>
  );
}

export default App;
