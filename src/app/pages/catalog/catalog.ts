import { Component } from '@angular/core';
import { SearchFilter } from '../../components/search-filter/search-filter';

@Component({
  selector: 'app-catalog',
  imports: [SearchFilter],
  templateUrl: './catalog.html',
  styleUrl: './catalog.css',
})
export class Catalog {}
