
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchRecipes,addRecipe,deleteRecipe,updateRecipe} from "./features/recipesSlice";
import RecipeForm from "./components/RecipesForm";
import RecipeList from "./components/RecipesList";

function App() {

  const dispatch = useDispatch();

  const { recipes, loading, error } = useSelector(
    (state) => state.recipes
  );

  const [search, setSearch] = useState("");
  const [editingRecipe, setEditingRecipe] = useState(null);

  // Fetch API
  useEffect(() => {
    dispatch(fetchRecipes());
  }, [dispatch]);

  // Add and Update Recipe
  const handleSubmit = (recipeData) => {

    if (editingRecipe) {
      dispatch(
        updateRecipe({
          id: editingRecipe.id,
          ...recipeData
        })
      );

      setEditingRecipe(null);

    } else {
      dispatch(addRecipe(recipeData));
    }
  };

  // Search by Cuisine
  const filteredRecipes = recipes.filter((recipe) =>
    recipe.cuisine?.toLowerCase().includes(search.toLowerCase())
  );

  return (

    <div className="container py-4">

      <h2 className="text-center text-success mb-4">
        Recipe Management App
      </h2>

      {/* Recipe Form */}

      <RecipeForm
        onSubmit={handleSubmit}
        editingRecipe={editingRecipe}
        onCancel={() => setEditingRecipe(null)}
      />

      {/* Search */}

      <input
        type="text"
        className="form-control mb-4"
        placeholder="Search by cuisine..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Loading */}

      {loading && (
        <h5 className="text-center text-primary">
          Loading Recipes...
        </h5>
      )}

      {/* Error */}

      {error && (
        <div className="text-center text-danger">
          <p>{error}</p>

          <button
            className="btn btn-warning"
            onClick={() => dispatch(fetchRecipes())}
          >
            Try Again
          </button>
        </div>
      )}

      {/* Recipe List */}

      {!loading && !error && (

        <>
          <h4 className="mb-3">
            Available Recipes ({filteredRecipes.length})
          </h4>

          {filteredRecipes.length > 0 ? (

            <RecipeList
              recipes={filteredRecipes}
              onEdit={setEditingRecipe}
              onDelete={(id) => dispatch(deleteRecipe(id))}
            />

          ) : (

            <h5 className="text-center text-muted">
              No Recipes Found
            </h5>

          )}
        </>

      )}

    </div>
  );
}

export default App;
