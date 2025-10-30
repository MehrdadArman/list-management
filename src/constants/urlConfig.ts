type EnvoirmentT = "develop" | "production";
export const envoirment: EnvoirmentT =
  import.meta.env.VITE_ENVIRONMENT || "develop";

export const baseUrl: string =
  envoirment === "production"
    ? "http://localhost:3000"
    : "http://localhost:3000";

export const getItemsUrl = `${baseUrl}/items`;
export const addItemUrl = `${baseUrl}/items`;
export const updateItemUrl = (id: string) => `${baseUrl}/items/${id}`;
export const deleteItemUrl = (id: string) => `${baseUrl}/items/${id}`;
