import type { ItemT } from "@/typing/items";
import { useCallback, useState } from "react";
import useItems from "./useItems";

const useAddItemModal = () => {
  const { handleAddItem } = useItems();
  const [addItemModalOpen, setAddItemModalOpen] = useState(false);

  const openAddItemModal = useCallback(() => {
    setAddItemModalOpen((prev) => !prev);
  }, [setAddItemModalOpen]);

  const handleAddItemSubmit = useCallback(
    async (values: Pick<ItemT, "title" | "subtitle">) => {
      await handleAddItem(values);
      setAddItemModalOpen(false);
    },
    [handleAddItem, setAddItemModalOpen]
  );

  return {
    addItemModalOpen,
    openAddItemModal,
    setAddItemModalOpen,
    handleAddItemSubmit,
  };
};

export default useAddItemModal;
