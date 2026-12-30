import { Component, input } from '@angular/core';
import { Model } from '../../models/model';
import { CurrencyPipe, DecimalPipe } from '@angular/common';
@Component({
  selector: 'app-model-card',
  imports: [CurrencyPipe, DecimalPipe],
  templateUrl: './model-card.html',
  styleUrl: './model-card.css',
})
export class ModelCard {
  model = input.required<Model>();
}
