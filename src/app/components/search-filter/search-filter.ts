import { Component, input, output } from '@angular/core';
import { Provider } from '../../models/provider';

@Component({
  selector: 'app-search-filter',
  imports: [],
  templateUrl: './search-filter.html',
  styleUrl: './search-filter.css',
})
export class SearchFilter {
  providers = input<Provider[]>([]);

  searchChange = output<string>();

  providerChange = output<string>();

  onSearch(value: string): void {
    this.searchChange.emit(value);
  }

  onProviderChange(value: string): void {
    this.providerChange.emit(value);
  }
}
