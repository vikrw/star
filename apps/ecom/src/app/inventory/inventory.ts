import { Component, OnInit, signal } from '@angular/core';

import { AgGridAngular } from 'ag-grid-angular';
import { ColDef } from 'ag-grid-community';

import { Products } from '../services/products.service';
import { Inventory as InventoryItem } from '../modals/inventory.modal';
import { registerAgGridModules } from '../core/ag-grid.registry';

// Register once when this file is loaded (Lazy Loaded Chunk)
registerAgGridModules();

@Component({
  selector: 'app-inventory',
  imports: [AgGridAngular],
  templateUrl: './inventory.html',
  styleUrl: './inventory.scss'
})
export class Inventory implements OnInit {
  inventories = signal<InventoryItem[]>([])
  public pagination = true;
  public paginationPageSize = 10; // Sets 10 rows per page
  public paginationPageSizeSelector = [10, 20, 50, 100];

  defaultColDef: ColDef = {
    filter: true,
    floatingFilter: true,
    sortable: true,
    resizable: true,
    minWidth: 100,
    autoHeight: true
  }

  colDefs: ColDef<any>[] = [
    { field: 'id', headerName: 'ID' },
    { field: 'name', headerName: 'Name' },
    {
      field: 'quantity',
      headerName: 'Quantity',
      cellClassRules: {
        'green': (params) => params.value > 100,
        'red': (params) => params.value < 100
      }
    },
    { field: 'price', headerName: 'Price' },
    { field: 'buy_date', headerName: 'Buy Date' },
    { field: 'sell_date', headerName: 'Sell Date' },
    { field: 'manufacturer', headerName: 'Manufacturer' },
  ];

  constructor(
    private productService: Products
  ) {
  }

  ngOnInit() {
    this.loadInvetories();
  }

  loadInvetories() {
    this.productService.getInventories()
      .subscribe({
        next: (response) => {
          this.inventories.set(response);
        }
      })
  }

}
