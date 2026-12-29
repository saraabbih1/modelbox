import { Routes } from '@angular/router';

import { Catalog } from './pages/catalog/catalog';
import { ModelDetails } from './pages/model-details/model-details';
import { Comparison } from './pages/comparison/comparison';
import { NotFound } from './pages/not-found/not-found';

export const routes: Routes = [
  { path: '', redirectTo: 'models', pathMatch: 'full' },
  { path: 'models', component: Catalog },
  { path: 'models/:id', component: ModelDetails },
  { path: 'compare', component: Comparison },
  { path: '**', component: NotFound },
];
