import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { getItems, addItem, deleteItem, updateItem } from "@/redux/items/thunk";
import type { ItemT } from "@/typing/items";
import { useCallback } from "react";

const useItems = () => {
  const dispatch = useAppDispatch();
  const { itemsList, getItemsLoading, error } = useAppSelector(
    (state) => state.items
  );
  const handleAddItem = useCallback(
    (item: Pick<ItemT, "title" | "subtitle">) => {
      return dispatch(addItem(item as ItemT)).unwrap();
    },
    [dispatch]
  );

  const handleDeleteItem = useCallback(
    (id: string) => {
      return dispatch(deleteItem(id)).unwrap();
    },
    [dispatch]
  );

  const handleUpdateItem = useCallback(
    (item: ItemT) => {
      return dispatch(updateItem(item)).unwrap();
    },
    [dispatch]
  );

  const handleFetchItems = useCallback(() => {
    return dispatch(getItems()).unwrap();
  }, [dispatch]);

  return {
    itemsList,
    getItemsLoading,
    error,
    handleAddItem,
    handleDeleteItem,
    handleUpdateItem,
    handleFetchItems,
  };
};

export default useItems;
