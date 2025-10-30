import type { ItemT } from "@/typing/items";
import { createSlice } from "@reduxjs/toolkit";
import { getItems, addItem, deleteItem, updateItem } from "./thunk";

interface ItemStateT {
  itemsList: ItemT[];
  getItemsLoading: boolean;
  error: string | null;
  addItemLoading: boolean;
  addItemError: string | null;
  deleteItemLoading: boolean;
  deleteItemError: string | null;
  updateItemLoading: boolean;
  updateItemError: string | null;
}

const initialState: ItemStateT = {
  itemsList: [],
  getItemsLoading: false,
  error: null,
  addItemLoading: false,
  addItemError: null,
  deleteItemLoading: false,
  deleteItemError: null,
  updateItemLoading: false,
  updateItemError: null,
};

const itemsSlice = createSlice({
  name: "items",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // Get items reducers
    builder.addCase(getItems.pending, (state) => {
      state.getItemsLoading = true;
      state.error = null;
    });
    builder.addCase(getItems.fulfilled, (state, action) => {
      state.getItemsLoading = false;
      state.itemsList = action.payload;
    });
    builder.addCase(getItems.rejected, (state, action) => {
      state.getItemsLoading = false;
      state.error = action.error.message!;
    });

    // Add item reducers
    builder.addCase(addItem.pending, (state) => {
      state.addItemLoading = true;
      state.addItemError = null;
    });
    builder.addCase(addItem.fulfilled, (state, action) => {
      const newItem = action.payload;

      state.addItemLoading = false;
      state.itemsList = [...state.itemsList, newItem];
      state.addItemError = null;
    });
    builder.addCase(addItem.rejected, (state, action) => {
      state.addItemLoading = false;
      state.addItemError = action.error.message!;
    });

    // Delete item reducers
    builder.addCase(deleteItem.pending, (state) => {
      state.deleteItemLoading = true;
      state.deleteItemError = null;
    });
    builder.addCase(deleteItem.fulfilled, (state, action) => {
      const deletedItemId = action.payload.id;
      const updatedItemsList = state.itemsList.filter(
        (item) => item.id !== deletedItemId
      );

      state.deleteItemLoading = false;
      state.itemsList = updatedItemsList;
      state.deleteItemError = null;
    });
    builder.addCase(deleteItem.rejected, (state, action) => {
      state.deleteItemLoading = false;
      state.deleteItemError = action.error.message!;
    });

    // Update item reducers
    builder.addCase(updateItem.pending, (state) => {
      state.updateItemLoading = true;
      state.updateItemError = null;
    });
    builder.addCase(updateItem.fulfilled, (state, action) => {
      const updatedItem = action.payload;

      const index = state.itemsList.findIndex(
        (item) => item.id === updatedItem.id
      );
      if (index !== -1) {
        state.itemsList[index] = updatedItem;
      }

      state.updateItemLoading = false;
      state.updateItemError = null;
    });
    builder.addCase(updateItem.rejected, (state, action) => {
      state.updateItemLoading = false;
      state.updateItemError = action.error.message!;
    });
  },
});

export default itemsSlice.reducer;
