import React from "react";

function PlantCard({ plant, onSoldOut }) {
  return (
    <li className="card">
      <img src={plant.image} alt={plant.name} />

      <h4>{plant.name}</h4>

      <p>${plant.price}</p>

      <button
        onClick={() => onSoldOut(plant.id)}
        disabled={plant.soldOut}
      >
        {plant.soldOut ? "Out of Stock" : "In Stock"}
      </button>
    </li>
  );
}

export default PlantCard;