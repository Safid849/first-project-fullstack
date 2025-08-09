import { useEffect, useState } from "react";

function App() {
  function addCharacter() {
  fetch("/characters", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Thor",
      realName: "Thor Odinson",
      universe: "Asgard"
    })
  })
    .then(res => res.json())
    .then(data => {
      console.log(data);
      // On recharge la liste
      setCharacters(prev => [...prev, data.character]);
    });
}
function deleteCharacter(id) {
  fetch(`/characters/${id}`, { method: "DELETE" })
    .then(res => res.json())
    .then(() => {
      setCharacters(prev => prev.filter(c => c.id !== id));
    });
}
function updateCharacter(id) {
  fetch(`/characters/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ universe: "Multiverse" })
  })
    .then(res => res.json())
    .then(data => {
      setCharacters(prev =>
        prev.map(c => (c.id === id ? data.character : c))
      );
    });
}


  const [characters, setCharacters] = useState([]);

  useEffect(() => {
    fetch("/characters") // grâce au proxy, ça va vers le backend
      .then(res => res.json())
      .then(data => setCharacters(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h1>Liste des personnages</h1>
      <ul>
        {characters.map(c => (
          <li key={c.id}>
            {c.name} ({c.realName}) - {c.universe}
          </li>
        ))}
      </ul>
    </div>
//    <button onClick={addCharacter}>Ajouter Thor</button>
//<button onClick={() => deleteCharacter(c.id)}>Supprimer</button>
//<button onClick={() => updateCharacter(c.id)}>Changer univers</button>  
);
}

export default App;
