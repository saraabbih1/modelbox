import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModelCard } from './model-card';
import { Model } from '../../models/model';

describe('ModelCard', () => {
  let component: ModelCard;
  let fixture: ComponentFixture<ModelCard>;

  const mockModel: Model = {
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
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModelCard],
    }).compileComponents();

    fixture = TestBed.createComponent(ModelCard);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('model', mockModel);

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display the model name', () => {
    expect(fixture.nativeElement.textContent).toContain('Claude Opus 5.6');
  });
});
