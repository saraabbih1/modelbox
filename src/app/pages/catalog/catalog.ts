import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { SearchFilter } from '../../components/search-filter/search-filter';
import { ModelList } from '../../components/model-list/model-list';
import { ModelService } from '../../services/model';
import { Model } from '../../models/model';
import { Provider } from '../../models/provider';

@Component({
  selector: 'app-catalog',
  imports: [SearchFilter, ModelList],
  templateUrl: './catalog.html',
  styleUrl: './catalog.css',
})
export class Catalog implements OnInit {
  private modelService = inject(ModelService);

  models = signal<Model[]>([]);
  providers = signal<Provider[]>([]);

  searchTerm = signal('');
  selectedProvider = signal('all');

  filteredModels = computed(() => {
    const search = this.searchTerm().trim().toLowerCase();
    const provider = this.selectedProvider();

    return this.models().filter((model) => {
      const matchesSearch = model.name.toLowerCase().includes(search);

      const matchesProvider = provider === 'all' || model.provider === provider;

      return matchesSearch && matchesProvider;
    });
  });

  ngOnInit(): void {
    this.modelService.getModels().subscribe({
      next: (data) => this.models.set(data),
      error: (err) => console.error(err),
    });

    this.modelService.getProviders().subscribe({
      next: (data) => this.providers.set(data),
      error: (err) => console.error(err),
    });
  }
}
