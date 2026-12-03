
import React from "react";

function RecipeList({ recipes, onEdit, onDelete }) {

  return (
    <div className="row">

      {recipes.map((recipe) => (

        <div className="col-md-4 col-lg-3 mb-4" key={recipe.id}>

          <div className="card h-100 shadow-sm">

            <img
              src={recipe.image}
              className="card-img-top recipe-img"
              alt={recipe.name}
            />

            <div className="card-body">

              <h5 className="card-title">
                {recipe.name}
              </h5>

              <p className="card-text">
                Cuisine: {recipe.cuisine}
              </p>

              <button
                className="btn btn-primary btn-sm me-2"
                onClick={() => onEdit(recipe)}
              >
                Edit
              </button>

              <button
                className="btn btn-danger btn-sm"
                onClick={() => onDelete(recipe.id)}
              >
                Delete
              </button>

            </div>
          </div>

        </div>

      ))}

    </div>
  );
}

export default RecipeList;
