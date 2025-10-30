import { useCallback, useState } from "react";
import useItems from "./useItems";
import type { ItemT } from "@/typing/items";

const useEditItemModal = () => {
  const { handleUpdateItem } = useItems();
  const [editItemModalOpen, setEditItemModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<ItemT | null>(null);

  const handleSelectItem = useCallback(
    (item: ItemT) => {
      setSelectedItem(item);
      setEditItemModalOpen(true);
    },
    [setSelectedItem, setEditItemModalOpen]
  );

  const handleUpdateItemSubmit = useCallback(
    async (item: ItemT) => {
      await handleUpdateItem(item);
      setEditItemModalOpen(false);
    },
    [handleUpdateItem, setEditItemModalOpen]
  );

  return {
    editItemModalOpen,
    selectedItem,
    handleSelectItem,
    handleUpdateItemSubmit,
    setEditItemModalOpen,
  };
};

export default useEditItemModal;
