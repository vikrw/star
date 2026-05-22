export interface Inventory {
  id: number;
  name: string;
  quantity: number;
  price: number;
  buy_date: string;
  sell_date: string;
  manufacturer: string;
  status: InventoryStatus;
}

export type InventoryStatus = 'IN_STOCK' | 'LOW_STOCK' | 'OUT_OF_STOCK';

export interface AIPriceUploadPayload {
  inventory_id: number;
  original_price: number;
  proposed_price: number;
  ai_reasoning: string;
}

export interface AiWidgetSignal {
  widgetType: 'PRICE_APPROVAL_TABLE' | 'RESTOCK_WARNING_CHART';
  payload: AIPriceUploadPayload[];
}
