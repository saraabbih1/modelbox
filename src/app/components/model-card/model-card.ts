import { Component, input } from '@angular/core';
import { Model } from '../../models/model';

@Component({
  selector: 'app-model-card',
  imports: [],
  templateUrl: './model-card.html',
  styleUrl: './model-card.css',
})
export class ModelCard {
  model = input.required<Model>();
}
