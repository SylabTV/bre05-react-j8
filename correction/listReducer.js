const listReducer = (state, action) => {
  // affiche l'action reçue pour debug
  console.log(action);

  // action pour ajouter une tâche
  if (action.type === "add_task") {
    // on copie le tableau des tâches
    let newTasks = Array.from(state.tasks);

    // on donne un id à la tâche
    action.task.id = newTasks.length;

    // on ajoute la nouvelle tâche
    newTasks.push(action.task);

    console.log(newTasks);

    // on retourne le nouveau state
    return { tasks: newTasks };
  }

  // action pour terminer une tâche
  else if (action.type === "finish_task") {
    // on copie le tableau des tâches
    let newTasks = Array.from(state.tasks);

    // on cherche la tâche concernée
    for (let task of newTasks) {
      if (task.id === action.task.id) {
        task.done = true;
      }
    }

    console.log(newTasks);

    // on retourne le state mis à jour
    return { tasks: newTasks };
  }

  // action pour supprimer une tâche
  else if (action.type === "remove_task") {
    // on copie le tableau des tâches
    let newTasks = Array.from(state.tasks);

    // on parcourt les tâches
    for (let i = 0; i < newTasks.length; i++) {
      if (newTasks[i].id === action.task.id) {
        // on enlève la tâche du tableau
        newTasks = newTasks.toSpliced(i, 1);
      }
    }

    console.log(newTasks);

    // on retourne le nouveau state
    return { tasks: newTasks };
  }

  // si l'action n'est pas reconnue
  else {
    return state;
  }
};

export default listReducer;
