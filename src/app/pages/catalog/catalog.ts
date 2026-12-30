import { Component, inject, OnInit, signal } from '@angular/core';
import { SearchFilter } from '../../components/search-filter/search-filter';
import { ModelList } from '../../components/model-list/model-list';
import { ModelService } from '../../services/model';
import { Model } from '../../models/model';

@Component({
  selector: 'app-catalog',
  imports: [SearchFilter, ModelList],
  templateUrl: './catalog.html',
  styleUrl: './catalog.css',
})
export class Catalog implements OnInit {
  private modelService = inject(ModelService);

  models = signal<Model[]>([]);

  ngOnInit(): void {
    this.modelService.getModels().subscribe({
      next: (data) => {
        this.models.set(data);
      },
      error: (err) => {
        console.error(err);
      },
    });
  }
}
