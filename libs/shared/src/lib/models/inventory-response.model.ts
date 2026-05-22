import { Inventory } from './inventory.model';

export interface InventoryResponse<T> {
  data: Inventory[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
