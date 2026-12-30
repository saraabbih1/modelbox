import { Component } from '@angular/core';
import { ComparisonTable } from '../../components/comparison-table/comparison-table';

@Component({
  selector: 'app-comparison',
  imports: [ComparisonTable],
  templateUrl: './comparison.html',
  styleUrl: './comparison.css',
})
export class Comparison {}
