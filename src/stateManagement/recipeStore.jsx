import { create } from "zustand";
import { recipeApi } from "../api/axiosInstance";

export const useRecipeStore = create((set) => ({
  loading: false,
  error: null,
  cuisines: [],
  quickRecipe: null,
  recipesByCuisine: {},
  recipeById: {},

  getCuisine: async () => {
    set({ loading: true, error: null });
    try {
      const { data } = await recipeApi.get("/cuisine");
      if (data?.success) {
        set({ cuisines: data.cuisines || [], loading: false });
        return data;
      }
      set({ error: data?.message || "Failed to load cuisines", loading: false });
      return null;
    } catch (err) {
      set({ error: err.message || "Network error", loading: false });
      return null;
    }
  },

  quickMeal: async () => {
    set({ loading: true, error: null });
    try {
      const { data } = await recipeApi.get("/quickRecipe");
      if (data?.success) {
        set({ quickRecipe: data.recipe || null, loading: false });
        return data;
      }
      set({ error: data?.message || "Failed to load quick recipe", loading: false });
      return null;
    } catch (err) {
      set({ error: err.message || "Network error", loading: false });
      return null;
    }
  },

  mealByCuisine: async (cuisine) => {
    set({ loading: true, error: null });
    try {
      const { data } = await recipeApi.get(`/cusine/${encodeURIComponent(cuisine)}`);
      if (data?.success) {
        set((state) => ({
          recipesByCuisine: { ...state.recipesByCuisine, [cuisine]: data.recipes || [] },
          loading: false,
        }));
        return data;
      }
      set({ error: data?.message || "Failed to load recipes", loading: false });
      return null;
    } catch (err) {
      set({ error: err.message || "Network error", loading: false });
      return null;
    }
  },

  getRecipe: async (recipeNo) => {
    set({ loading: true, error: null });
    try {
      const { data } = await recipeApi.get(`/recipe/${encodeURIComponent(recipeNo)}`);
      if (data?.success) {
        set((state) => ({
          recipeById: { ...state.recipeById, [recipeNo]: data.recipeDetail || null },
          loading: false,
        }));
        return data;
      }
      set({ error: data?.message || "Failed to load recipe", loading: false });
      return null;
    } catch (err) {
      set({ error: err.message || "Network error", loading: false });
      return null;
    }
  },
}));

export default useRecipeStore;
