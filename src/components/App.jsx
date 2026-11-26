
import React, { useState, useEffect } from "react";

function App() {
  // Store all plants
  const [plants, setPlants] = useState([]);

  // Store form input values
  const [formData, setFormData] = useState({
    name: "",
    image: "",
    price: "",
  });

  // Store search input
  const [searchTerm, setSearchTerm] = useState("");

  // Fetch plants when the application loads
  useEffect(() => {
    fetch("http://localhost:6001/plants")
      .then((response) => response.json())
      .then((data) => setPlants(data))
      .catch((error) => console.error(error));
  }, []);

  // Handle form input changes
  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  // Submit a new plant
  function handleSubmit(e) {
    e.preventDefault();

    const newPlant = {
      ...formData,
      price: parseFloat(formData.price),
    };

    fetch("http://localhost:6001/plants", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newPlant),
    })
      .then((response) => response.json())
      .then((data) => {
        setPlants([...plants, data]);

        setFormData({
          name: "",
          image: "",
          price: "",
        });
      })
      .catch((error) => console.error(error));
  }

  // Mark a plant as sold out
  function handleSoldOut(id) {
    setPlants(
      plants.map((plant) =>
        plant.id === id
          ? { ...plant, soldOut: true }
          : plant
      )
    );
  }

  // Filter plants by name
  const filteredPlants = plants.filter((plant) =>
    plant.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <h1>Plantsy</h1>

      {/* New Plant Form */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Plant name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="image"
          placeholder="Image URL"
          value={formData.image}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          required
        />

        <button type="submit">Add Plant</button>
      </form>

      {/* Search Input */}
      <input
        type="text"
        placeholder="Type a name to search..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* Plant List */}
      <div className="plants-container">
        {filteredPlants.map((plant) => (
          <div key={plant.id} data-testid="plant-item">
            <img src={plant.image} alt={plant.name} />

            <h3>{plant.name}</h3>

            <p>${plant.price}</p>

            <button
              onClick={() => handleSoldOut(plant.id)}
              disabled={plant.soldOut}
            >
              {plant.soldOut ? "Sold Out" : "In Stock"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
