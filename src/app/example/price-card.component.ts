import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-price-card',
  templateUrl: './price-card.component.html',
  styleUrls: ['./price-card.component.css']
})
export class PriceCardComponent {
  @Input() category!: string;
  @Input() pricePerMonth!: number;
  @Input() description!: string;
  @Output() signupClicked = new EventEmitter<void>();

  onSignup() {
    this.signupClicked.emit();
  }
}

