import { configureStore } from "@reduxjs/toolkit";
import rootReducer from "./rootReducer";
import { toastMiddleware } from "./toastMiddleware";

export const createStore = () =>
  configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(toastMiddleware),
  });

export const store = createStore();

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
