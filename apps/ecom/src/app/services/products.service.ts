import { HttpClient, httpResource, HttpResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

import { Product } from '../modals/product.modal';
import { environment } from '../config';
import { map, Observable } from 'rxjs';
import { Inventory } from '../modals/inventory.modal';
import { InventoryResponse } from '../modals/inventory-response.modal';

@Injectable({
  providedIn: 'root'
})
export class Products {
  http = inject(HttpClient);
  baseUrl = `${environment.apiUrl}/products`;

  products = httpResource<Product[]>(() => this.baseUrl);

  getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.baseUrl}/${id}`);
  }

  // getInventories(page = 1, limit = 10): Observable<InventoryResponse<Inventory[]>> {
  //   return this.http.get<Inventory[]>(
  //     `${this.baseUrl}/inventory?page=${page}&limit=${limit}`,
  //     { observe: 'response' }
  //   ).pipe(
  //     map((res: HttpResponse<Inventory[]>) => {
  //       const body = res.body ?? [];
  //       const totalHeader = res.headers.get('X-Total-Count');
  //       const total = totalHeader ? +totalHeader : body.length;
  //       const totalPages = Math.ceil(total / limit);
  //       return {
  //         data: body,
  //         total,
  //         page,
  //         limit,
  //         totalPages
  //       } as InventoryResponse<Inventory[]>;
  //     })
  //   );

  getInventories(): Observable<Inventory[]> {
    return this.http.get<Inventory[]>(`${environment.apiUrl}/inventory`);
  }

}
