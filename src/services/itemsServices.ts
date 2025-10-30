import type { ItemT } from "@/typing/items";
import axiosApiInstance from "./axiosInterceptor";
import * as urls from "@/constants/urlConfig";

export const getItemsAsync = async () => {
  return await axiosApiInstance.get(urls.getItemsUrl);
};

export const addItemAsync = async (item: ItemT) => {
  return await axiosApiInstance.post(urls.addItemUrl, item);
};

export const deleteItemAsync = async (id: string) => {
  return await axiosApiInstance.delete(urls.deleteItemUrl(id));
};

export const updateItemAsync = async (item: ItemT) => {
  return await axiosApiInstance.put(urls.updateItemUrl(item.id), item);
};
