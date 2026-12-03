
import React, { useState, useEffect } from "react";

function RecipeForm({ onSubmit, editingRecipe, onCancel }) {

  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [cuisine, setCuisine] = useState("");

  useEffect(() => {
    if (editingRecipe) {
      setName(editingRecipe.name);
      setImage(editingRecipe.image);
      setCuisine(editingRecipe.cuisine);
    } else {
      setName("");
      setImage("");
      setCuisine("");
    }
  }, [editingRecipe]);

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit({
      name,
      image,
      cuisine
    });

    setName("");
    setImage("");
    setCuisine("");
  };

  return (
    <div className="card p-3 mb-4 shadow-sm">

      <h4>
        {editingRecipe ? "Update Recipe" : "Add Recipe"}
      </h4>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          className="form-control mb-2"
          placeholder="Recipe Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="url"
          className="form-control mb-2"
          placeholder="Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          required
        />

        <input
          type="text"
          className="form-control mb-3"
          placeholder="Cuisine"
          value={cuisine}
          onChange={(e) => setCuisine(e.target.value)}
          required
        />

        <button className="btn btn-success me-2" type="submit">
          {editingRecipe ? "Update Recipe" : "Add Recipe"}
        </button>

        {editingRecipe && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
          >
            Cancel
          </button>
        )}

      </form>
    </div>
  );
}

export default RecipeForm;
