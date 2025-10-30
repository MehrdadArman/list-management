import type { ItemT } from "@/typing/items";
import { createAsyncThunk } from "@reduxjs/toolkit";

import * as itemsServices from "@/services/itemsServices";

// Get items
export const getItems = createAsyncThunk<ItemT[]>("items/get", async () => {
  const { data } = await itemsServices.getItemsAsync();

  return data;
});

// Add item
export const addItem = createAsyncThunk<ItemT, ItemT>(
  "items/add",
  async (item) => {
    const { data } = await itemsServices.addItemAsync(item);

    return data;
  }
);

// Delete item
export const deleteItem = createAsyncThunk<ItemT, ItemT["id"]>(
  "items/delete",
  async (id) => {
    const { data } = await itemsServices.deleteItemAsync(id);

    return data;
  }
);

// Update item
export const updateItem = createAsyncThunk<ItemT, ItemT>(
  "items/update",
  async (item) => {
    const { data } = await itemsServices.updateItemAsync(item);

    return data;
  }
);
