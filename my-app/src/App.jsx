import { useState, useEffect } from "react";
import ToyForm from "./components/ToyForm";
import ToyContainer from "./components/ToyContainer";

function App() {
  const [showForm, setShowForm] = useState(false);
  const [toys, setToys] = useState([]);

  // ✅ WHEN: page loads → GET /toys → setToys(data)
  useEffect(() => {
    fetch("http://localhost:3001/toys")
      .then((r) => r.json())
      .then((data) => setToys(data));
  }, []);

  function handleClick() {
    setShowForm((show) => !show);
  }

  // ✅ WHEN: form submitted → POST /toys → append new toy to state
  function handleAddToy(newToyData) {
    fetch("http://localhost:3001/toys", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newToyData),
    })
      .then((r) => r.json())
      .then((newToy) => setToys([...toys, newToy]));
  }

  // ✅ WHEN: Like clicked → PATCH /toys/:id → replace updated toy in state
  function handleLike(toy) {
    fetch(`http://localhost:3001/toys/${toy.id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ likes: toy.likes + 1 }),
    })
      .then((r) => r.json())
      .then((updatedToy) => {
        setToys(toys.map((t) => (t.id === updatedToy.id ? updatedToy : t)));
      });
  }

  // ✅ WHEN: Donate clicked → DELETE /toys/:id → filter toy out of state
  function handleDelete(id) {
    fetch(`http://localhost:3001/toys/${id}`, {
      method: "DELETE",
    }).then(() => {
      setToys(toys.filter((t) => t.id !== id));
    });
  }

  return (
    <>
      {showForm ? <ToyForm onAddToy={handleAddToy} /> : null}
      <div className="button-bar">
        <button className="add-toy-btn" onClick={handleClick}>
          {showForm ? "Hide Form" : "Add a Toy!"}
        </button>
      </div>
      <ToyContainer
        toys={toys}
        onLike={handleLike}
        onDelete={handleDelete}
      />
    </>
  );
}

export default App;