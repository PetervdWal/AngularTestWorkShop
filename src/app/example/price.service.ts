import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface PriceCardModel {
  category: string;
  pricePerMonth: number;
  description: string;
}

@Injectable({ providedIn: 'root' })
export class PriceService {
  getPrices(): Observable<PriceCardModel[]> {
    return of([
      {
        category: 'Basic',
        pricePerMonth: 9,
        description: 'Essential features for personal use.'
      },
      {
        category: 'Pro',
        pricePerMonth: 29,
        description: 'Advanced features for professionals.'
      },
      {
        category: 'Enterprise',
        pricePerMonth: 99,
        description: 'Full suite for businesses and teams.'
      }
    ]);
  }
}

