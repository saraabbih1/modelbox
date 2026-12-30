import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { Catalog } from './catalog';
import { Model } from '../../models/model';
import { Provider } from '../../models/provider';

describe('Catalog', () => {
  let component: Catalog;
  let fixture: ComponentFixture<Catalog>;
  let httpMock: HttpTestingController;

  const mockModels: Model[] = [
    {
      id: '1',
      name: 'Claude Opus 5.6',
      provider: 'Anthropic',
      type: 'Multimodal',
      contextWindow: 1000000,
      inputPrice: 4,
      outputPrice: 20,
      releasedAt: '2026-12-21',
      status: 'available',
      openWeights: false,
      description: 'Modèle Claude',
    },
    {
      id: '2',
      name: 'Gemini Flash',
      provider: 'Google',
      type: 'Multimodal',
      contextWindow: 1000000,
      inputPrice: 2,
      outputPrice: 10,
      releasedAt: '2026-09-02',
      status: 'available',
      openWeights: false,
      description: 'Modèle Gemini',
    },
  ];

  const mockProviders: Provider[] = [
    { id: '1', name: 'Anthropic' },
    { id: '2', name: 'Google' },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Catalog],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(Catalog);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  function loadCatalog(): void {
    fixture.detectChanges();

    httpMock.expectOne('http://localhost:3000/models').flush(mockModels);

    httpMock.expectOne('http://localhost:3000/providers').flush(mockProviders);

    fixture.detectChanges();
  }

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load models and providers', () => {
    loadCatalog();

    expect(component.models()).toEqual(mockModels);
    expect(component.providers()).toEqual(mockProviders);

    expect(fixture.nativeElement.textContent).toContain('Claude Opus 5.6');
  });

  it('should filter models by name', () => {
    loadCatalog();

    component.searchTerm.set('CLAUDE');

    expect(component.filteredModels().length).toBe(1);

    expect(component.filteredModels()[0].name).toBe('Claude Opus 5.6');
  });

  it('should filter models by provider', () => {
    loadCatalog();

    component.selectedProvider.set('Google');

    expect(component.filteredModels().length).toBe(1);

    expect(component.filteredModels()[0].provider).toBe('Google');
  });

  it('should combine search and provider filters', () => {
    loadCatalog();

    component.searchTerm.set('Claude');
    component.selectedProvider.set('Google');

    expect(component.filteredModels().length).toBe(0);
  });
});
