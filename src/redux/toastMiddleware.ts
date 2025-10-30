// toastMiddleware.ts
import { isFulfilled, isRejected, type Middleware } from "@reduxjs/toolkit";
import { addItem, updateItem, deleteItem } from "@/redux/items/thunk";
import { toast, type ToastOptions } from "react-toastify";

const toastConfig = {
  position: "bottom-right",
} as ToastOptions;

// Toast middleware to show success and error messages for the actions
export const toastMiddleware: Middleware = () => (next) => (action) => {
  if (
    isFulfilled(action) &&
    [
      addItem.fulfilled.type,
      updateItem.fulfilled.type,
      deleteItem.fulfilled.type,
    ].includes(action.type)
  ) {
    switch (action.type) {
      case addItem.fulfilled.type:
        toast.success("Item added successfully!", toastConfig);
        break;
      case updateItem.fulfilled.type:
        toast.success("Item updated successfully!", toastConfig);
        break;
      case deleteItem.fulfilled.type:
        toast.success("Item deleted successfully!", toastConfig);
        break;
      default:
        toast.success("Action completed successfully!", toastConfig);
    }
  }

  if (
    isRejected(action) &&
    [
      addItem.rejected.type,
      updateItem.rejected.type,
      deleteItem.rejected.type,
    ].includes(action.type)
  ) {
    const errorMessage =
      action.error?.message || "Something went wrong. Please try again.";
    toast.error(errorMessage, toastConfig);
  }

  return next(action);
};
