import { useEffect } from "react";
import GlobalLoader from "@/components/loader/GlobalLoader";
import useItems from "./hooks/useItems";
import ItemsTable from "./components/ItemsTable";
import AddItemModal from "./components/AddItemModal";
import useAddItemModal from "./hooks/useAddItemModal";
import useEditItemModal from "./hooks/useEditItemModal";
import EditItemModal from "./components/EditItemModal";
import type { ItemT } from "@/typing/items";
import EmptyState from "./components/EmptyState";
import ErrorState from "./components/ErrorState";

const HomePage = () => {
  // Items hooks
  const {
    itemsList,
    getItemsLoading,
    error,
    handleDeleteItem,
    handleFetchItems,
  } = useItems();

  // Add item modal hooks
  const {
    addItemModalOpen,
    openAddItemModal,
    setAddItemModalOpen,
    handleAddItemSubmit,
  } = useAddItemModal();

  // Edit item modal hooks
  const {
    editItemModalOpen,
    selectedItem,
    handleSelectItem,
    handleUpdateItemSubmit,
    setEditItemModalOpen,
  } = useEditItemModal();

  useEffect(() => {
    handleFetchItems();
  }, [handleFetchItems]);

  if (getItemsLoading) {
    return <GlobalLoader />;
  }

  if (error) {
    return <ErrorState message={error as string} />;
  }

  if (itemsList.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="col-span-12 md:col-start-3 md:col-end-11 bg-white p-6 rounded-lg">
      <ItemsTable
        itemsList={itemsList}
        openAddItemModal={openAddItemModal}
        handleDeleteItem={handleDeleteItem}
        handleSelectItem={handleSelectItem}
      />

      <AddItemModal
        open={addItemModalOpen}
        setOpen={setAddItemModalOpen}
        handleAddItemSubmit={handleAddItemSubmit}
      />

      {selectedItem && (
        <EditItemModal
          open={editItemModalOpen}
          setOpen={setEditItemModalOpen}
          item={selectedItem as ItemT}
          handleUpdateItemSubmit={handleUpdateItemSubmit}
        />
      )}
    </div>
  );
};

export default HomePage;
