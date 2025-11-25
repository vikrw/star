import { Injectable, signal, computed } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SearchService {
  private _searchTerm = signal<string>('');
  
  searchTerm = this._searchTerm.asReadonly();
  
  setSearchTerm(term: string) {
    this._searchTerm.set(term);
  }
  
  clearSearch() {
    this._searchTerm.set('');
  }
}
