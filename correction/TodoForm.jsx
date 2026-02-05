const TodoForm = (props) => {
  // fonction appelée lors de la soumission du formulaire
  function handleSubmit(event) {
    event.preventDefault();

    // vérifie que l'input n'est pas vide
    if (event.target.task.value) {
      // création de l'objet tâche
      let task = {
        id: null,
        name: event.target.task.value,
        done: false,
      };

      // réinitialisation du champ input
      event.target.task.value = "";

      // envoi de la tâche au composant parent
      props.addTask(task);
    }
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input type="text" name="task" placeholder="Nouvelle tâche..." required />

      <button type="submit">Ajouter</button>
    </form>
  );
};

export default TodoForm;
