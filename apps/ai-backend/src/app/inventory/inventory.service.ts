import { Injectable } from '@nestjs/common';
import { Inventory } from '@star/shared';

@Injectable()
export class InventoryService {
    private readonly DB_URL = 'http://localhost:3000/inventory';

    // 1. Fetch all inventory
    async getInventory(): Promise<Inventory[]> {
        const response = await fetch(this.DB_URL);
        return await response.json();
    }

    // 2. Update a price
    async updatePrice(id: number, newPrice: number): Promise<Inventory> {
        const response = await fetch(`${this.DB_URL}/${id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ price: newPrice })
        });
        return await response.json();
    }
}
