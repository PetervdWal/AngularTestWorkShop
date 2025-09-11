import {Component, inject} from '@angular/core';
import {PriceService} from './price.service';
import {PriceCardComponent} from './price-card.component';
import {toSignal} from "@angular/core/rxjs-interop";
import { Router } from "@angular/router";

@Component({
  selector: 'app-price-container',
  templateUrl: './price-container.component.html',
  imports: [
    PriceCardComponent
  ],
  styleUrls: ['./price-container.component.css']
})
export class PriceContainerComponent {
  #priceService = inject(PriceService)
  #router = inject(Router);

  priceCards = toSignal(this.#priceService.getPrices())

  onSignup(category: string) {
    this.#router.navigate(['/', category])
  }
}

