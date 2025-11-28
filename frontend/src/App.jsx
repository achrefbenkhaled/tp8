import React, { useState, useEffect } from 'react';
import axios from 'axios';
function App() {
const [tasks, setTasks] = useState([]);
// Récupérer les tâches du backend Express
useEffect(() => {
axios.get('http://localhost:5000/api/tasks')
// L'URL de ton API backend
.then((response) => { setTasks(response.data);
// Mettre à jour l'état avec les données des tâches
})
.catch((error) => {
console.error('Erreur lors de la récupération des tâches:',
error);
}); },
[]); 
// Le tableau vide [] signifie qu'on effectue la requêteune seule fois, au montage du composant
return (
<div> <h1>Liste des Tâches</h1>
{tasks.length === 0 ? ( <p>Aucune tâche à afficher</p> ) :
( <ul> {tasks.map((task) => (
<li key={task._id}> {task.title} – {task.completed
? 'Complétée' : 'Non complétée'} </li> ))}
</ul> )}
</div>
);
}
export default App;