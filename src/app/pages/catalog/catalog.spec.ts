import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { Catalog } from './catalog';
import { Model } from '../../models/model';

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
      description: 'Modèle de test',
    },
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

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load and display models', () => {
    fixture.detectChanges();

    const request = httpMock.expectOne('http://localhost:3000/models');

    expect(request.request.method).toBe('GET');

    request.flush(mockModels);

    fixture.detectChanges();

    expect(component.models()).toEqual(mockModels);

    expect(fixture.nativeElement.textContent).toContain('Claude Opus 5.6');
  });
});
