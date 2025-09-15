import { Component, input, Input } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import {PriceCardForm} from './price-form.service';

@Component({
  selector: 'app-price-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  styleUrls: ['./price-form.component.css'],
  template: `
    <form [formGroup]="priceFormGroup()">
      <div>
        <label for="category">Category:</label>
        <input id="category" type="text" [formControl]="priceFormGroup().controls.category"/>
        @if(priceFormGroup().controls.category.hasError('required')){
          <p class="error">Category is required</p>
        }

      </div>
      <div>
        <label for="pricePerMonth">Price per Month:</label>
        <input id="pricePerMonth" type="number" [formControl]="priceFormGroup().controls.pricePerMonth"/>
        @if(priceFormGroup().controls.pricePerMonth.hasError('required')){
          <p class="error">Price per month is required</p>
        }
      </div>
      <div>
        <label for="description">Description:</label>
        <textarea id="description" [formControl]="priceFormGroup().controls.description"></textarea>
        @if(priceFormGroup().controls.description.hasError('required')){
          <p class="error">Description is required</p>
        }
      </div>
      <button type="submit" >Save</button>
    </form>
  `
})
export class PriceFormComponent {
  priceFormGroup = input.required<FormGroup<PriceCardForm>>()
}
