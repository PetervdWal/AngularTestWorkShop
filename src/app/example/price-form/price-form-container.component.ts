import { Component, inject, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { PriceFormService, PriceCard } from './price-form.service';
import { PriceFormComponent } from './price-form.component';
import {PriceService} from '../price.service';

@Component({
  selector: 'app-price-form-container',

  imports: [PriceFormComponent],
  template: `
    @if(form){
      <app-price-form [priceFormGroup]="form"></app-price-form>
    }

  `
})
export class PriceFormContainerComponent implements OnInit {
  #priceService = inject(PriceService);

  form: FormGroup | null = null;

  constructor(private priceFormService: PriceFormService) {}

  ngOnInit() {
    this.form = this.priceFormService.createForm();

    this.#priceService.getPrice("2").subscribe(
      (price) => {
        if(this.form){
          this.priceFormService.patchForm(this.form, price);
        }
      }
    )
  }
}
