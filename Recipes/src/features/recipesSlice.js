
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Fetch recipes from API
export const fetchRecipes = createAsyncThunk(
  "recipes/fetchRecipes",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch("https://dummyjson.com/recipes");

      if (!response.ok) {
        throw new Error("Failed to fetch recipes");
      }

      const data = await response.json();

      return data.recipes;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Initial state
const initialState = {
  recipes: [],
  loading: false,
  error: null
};

// Recipe Slice
const recipeSlice = createSlice({
  name: "recipes",
  initialState,

  reducers: {

    // Add Recipe
    addRecipe: (state, action) => {
      state.recipes.unshift({
        id: Date.now(),
        ...action.payload
      });
    },

    // Delete Recipe
    deleteRecipe: (state, action) => {
      state.recipes = state.recipes.filter(
        (recipe) => recipe.id !== action.payload
      );
    },

    // Update Recipe
    updateRecipe: (state, action) => {
      const index = state.recipes.findIndex(
        (recipe) => recipe.id === action.payload.id
      );

      if (index !== -1) {
        state.recipes[index] = {
          ...state.recipes[index],
          ...action.payload
        };
      }
    }

  },

  // API states
  extraReducers: (builder) => {

    builder
      .addCase(fetchRecipes.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchRecipes.fulfilled, (state, action) => {
        state.loading = false;
        state.recipes = action.payload;
      })

      .addCase(fetchRecipes.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Something went wrong";
      });

  }
});

export const {
  addRecipe,
  deleteRecipe,
  updateRecipe
} = recipeSlice.actions;

export default recipeSlice.reducer;
