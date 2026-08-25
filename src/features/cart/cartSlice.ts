import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Animal, CartItem } from "../../types";
import { toast } from "react-toastify";
import { api } from "../../services/api";
import { fetchAnimalsData } from "../animals/animalsSlice";

interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: [],
};

export const executeBuyNow = createAsyncThunk(
  "cart/buyNow",
  async (_, { getState, dispatch }) => {
    const state = getState() as {
      cart: CartState;
      animals: { animals: Animal[] };
    };
    const cartItems = state.cart.items;

    for (const item of cartItems) {
      const currentAnimal = state.animals.animals.find(
        (a) => a.id === item.animal.id,
      );
      if (currentAnimal) {
        const newStock = Math.max(0, currentAnimal.stock - item.quantity);
        await api.updateAnimal(currentAnimal.id, { stock: newStock });
      }
    }

    dispatch(fetchAnimalsData());
    toast.success("შენაძენი წარმატებით განხორციელდა!");
    return true;
  },
);

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<Animal>) => {
      const existingItem = state.items.find(
        (item) => item.animal.id === action.payload.id,
      );
      if (existingItem) {
        if (existingItem.quantity < action.payload.stock) {
          existingItem.quantity += 1;
          toast.success(`${action.payload.name} დაემატა კალათაში!`);
        } else {
          toast.error(`მარაგშია მხოლოდ ${action.payload.stock} ცალი!`);
        }
      } else {
        if (action.payload.stock > 0) {
          state.items.push({ animal: action.payload, quantity: 1 });
          toast.success(`${action.payload.name} დაემატა კალათაში!`);
        } else {
          toast.error("პროდუქტი ამოწურულია მარაგში!");
        }
      }
    },
    updateQuantity: (
      state,
      action: PayloadAction<{ id: string; delta: number }>,
    ) => {
      const item = state.items.find((i) => i.animal.id === action.payload.id);
      if (item) {
        const newQty = item.quantity + action.payload.delta;
        if (newQty > item.animal.stock) {
          toast.error(`მარაგშია მხოლოდ ${item.animal.stock} ცალი!`);
        } else if (newQty <= 0) {
          state.items = state.items.filter(
            (i) => i.animal.id !== action.payload.id,
          );
        } else {
          item.quantity = newQty;
        }
      }
    },
    removeFromCart: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((i) => i.animal.id !== action.payload);
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
  extraReducers: (builder) => {
    builder.addCase(executeBuyNow.fulfilled, (state) => {
      state.items = [];
    });
  },
});

export const { addToCart, updateQuantity, removeFromCart, clearCart } =
  cartSlice.actions;
export default cartSlice.reducer;
