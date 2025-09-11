import {ComponentFixture, TestBed} from '@angular/core/testing';
import {PriceContainerComponent} from './price-container.component';
import {PriceCardModel, PriceService} from './price.service';
import {of} from 'rxjs';
import { By } from '@angular/platform-browser';
import { NO_ERRORS_SCHEMA } from '@angular/core';

const mockPrices: PriceCardModel[] = [
  { category: 'Basic', pricePerMonth: 9, description: 'Essential features for personal use.' },
  { category: 'Pro', pricePerMonth: 29, description: 'Advanced features for professionals.' },
  { category: 'Enterprise', pricePerMonth: 99, description: 'Full suite for businesses and teams.' }
];

class MockPriceService {
  getPrices() {
    return of(mockPrices);
  }
}

import { Component, Input } from '@angular/core';
import {PriceCardComponent} from './price-card.component';
@Component({selector: 'app-price-card', template: ''})
class StubPriceCardComponent {
  @Input() category!: string;
  @Input() pricePerMonth!: number;
  @Input() description!: string;
}

describe('PriceContainerComponent', () => {
  let fixture: ComponentFixture<PriceContainerComponent>;
  let component: PriceContainerComponent;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [StubPriceCardComponent],
      providers: [
        { provide: PriceService, useClass: MockPriceService }
      ]
    }).overrideComponent(PriceContainerComponent, {
      remove:{imports:[PriceCardComponent]},
      add: {imports: [StubPriceCardComponent]}
    });


    fixture = TestBed.createComponent(PriceContainerComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
    fixture.detectChanges();
  });

  it('should fetch and display price cards from the service', () => {
    expect(component.priceCards()).toEqual(mockPrices);
  });

  it('should render the correct number of app-price-card components', () => {
    const priceCardDEs = fixture.debugElement.queryAll(By.directive(StubPriceCardComponent));
    expect(priceCardDEs.length).toBe(mockPrices.length);
  });

  it('should bind correct data to the first app-price-card component', () => {
    const priceCardDEs = fixture.debugElement.queryAll(By.directive(StubPriceCardComponent));
    const firstChild = priceCardDEs[0].componentInstance as StubPriceCardComponent;
    expect(firstChild.category).toBe(mockPrices[0].category);
    expect(firstChild.pricePerMonth).toBe(mockPrices[0].pricePerMonth);
    expect(firstChild.description).toBe(mockPrices[0].description);
  });

  it('should bind correct data to the last app-price-card component', () => {
    const priceCardDEs = fixture.debugElement.queryAll(By.directive(StubPriceCardComponent));
    const lastIndex = mockPrices.length - 1;
    const lastChild = priceCardDEs[lastIndex].componentInstance as StubPriceCardComponent;
    expect(lastChild.category).toBe(mockPrices[lastIndex].category);
    expect(lastChild.pricePerMonth).toBe(mockPrices[lastIndex].pricePerMonth);
    expect(lastChild.description).toBe(mockPrices[lastIndex].description);
  });
});

