import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "../../services/api";
import type { Animal, AnimalWithCategory } from "../../types";

interface AnimalsState {
  animals: Animal[];
  animalCategories: AnimalWithCategory[];
  loading: boolean;
  error: string | null;
}

const initialState: AnimalsState = {
  animals: [],
  animalCategories: [],
  loading: false,
  error: null,
};

export const fetchAnimalsData = createAsyncThunk(
  "animals/fetchAll",
  async () => {
    const [animals, animalCategories] = await Promise.all([
      api.getAnimals(),
      api.getAnimalCategories(),
    ]);
    return { animals, animalCategories };
  },
);

export const addAnimal = createAsyncThunk(
  "animals/add",
  async (data: Omit<Animal, "id">) => {
    return await api.createAnimal(data);
  },
);

export const updateAnimal = createAsyncThunk(
  "animals/update",
  async ({ id, data }: { id: string; data: Partial<Animal> }) => {
    return await api.updateAnimal(id, data);
  },
);

export const deleteAnimal = createAsyncThunk(
  "animals/delete",
  async (id: string) => {
    await api.deleteAnimal(id);
    return id;
  },
);

export const assignCategory = createAsyncThunk(
  "animals/assignCategory",
  async ({
    animal_id,
    category_id,
  }: {
    animal_id: string;
    category_id: string;
  }) => {
    return await api.assignCategory({ animal_id, category_id });
  },
);

export const removeCategory = createAsyncThunk(
  "animals/removeCategory",
  async (linkId: string) => {
    await api.removeCategory(linkId);
    return linkId;
  },
);

const animalsSlice = createSlice({
  name: "animals",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAnimalsData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAnimalsData.fulfilled, (state, action) => {
        state.loading = false;
        state.animals = action.payload.animals;
        state.animalCategories = action.payload.animalCategories;
      })
      .addCase(fetchAnimalsData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Error loading animals";
      })
      .addCase(addAnimal.fulfilled, (state, action) => {
        state.animals.push(action.payload);
      })
      .addCase(updateAnimal.fulfilled, (state, action) => {
        const index = state.animals.findIndex(
          (a) => a.id === action.payload.id,
        );
        if (index !== -1) state.animals[index] = action.payload;
      })
      .addCase(deleteAnimal.fulfilled, (state, action) => {
        state.animals = state.animals.filter((a) => a.id !== action.payload);
      })
      .addCase(assignCategory.fulfilled, (state, action) => {
        state.animalCategories.push(action.payload);
      })
      .addCase(removeCategory.fulfilled, (state, action) => {
        state.animalCategories = state.animalCategories.filter(
          (c) => c.id !== action.payload,
        );
      });
  },
});

export default animalsSlice.reducer;
