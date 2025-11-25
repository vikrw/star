import { Inventory } from "./inventory.modal";

export interface InventoryResponse<T> {
  data: Inventory[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
