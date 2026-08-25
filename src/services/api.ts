import axios from "axios";
import type { Animal, Category, AnimalWithCategory } from "../types";

const API_URL = "http://localhost:3001";

export const api = {
  // Animals CRUD
  getAnimals: () =>
    axios.get<Animal[]>(`${API_URL}/animals`).then((res) => res.data),
  createAnimal: (data: Omit<Animal, "id">) =>
    axios.post<Animal>(`${API_URL}/animals`, data).then((res) => res.data),
  updateAnimal: (id: string, data: Partial<Animal>) =>
    axios
      .patch<Animal>(`${API_URL}/animals/${id}`, data)
      .then((res) => res.data),
  deleteAnimal: (id: string) => axios.delete(`${API_URL}/animals/${id}`),

  // Categories CRUD
  getCategories: () =>
    axios.get<Category[]>(`${API_URL}/categories`).then((res) => res.data),
  createCategory: (data: Omit<Category, "id">) =>
    axios.post<Category>(`${API_URL}/categories`, data).then((res) => res.data),
  updateCategory: (id: string, data: Partial<Category>) =>
    axios
      .patch<Category>(`${API_URL}/categories/${id}`, data)
      .then((res) => res.data),
  deleteCategory: (id: string) => axios.delete(`${API_URL}/categories/${id}`),

  // Animals with Categories CRUD
  getAnimalCategories: () =>
    axios
      .get<AnimalWithCategory[]>(`${API_URL}/animals_with_categories`)
      .then((res) => res.data),
  assignCategory: (data: { animal_id: string; category_id: string }) =>
    axios
      .post<AnimalWithCategory>(`${API_URL}/animals_with_categories`, data)
      .then((res) => res.data),
  removeCategory: (linkId: string) =>
    axios.delete(`${API_URL}/animals_with_categories/${linkId}`),
};
