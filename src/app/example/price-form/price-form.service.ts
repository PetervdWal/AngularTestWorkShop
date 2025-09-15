import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';

export interface PriceCard {
  category: string;
  pricePerMonth: number;
  description: string;
}

export interface PriceCardForm {
  category: FormControl<string | null>;
  pricePerMonth: FormControl<number | null>;
  description: FormControl<string | null>;
}

@Injectable({ providedIn: 'root' })
export class PriceFormService {
  constructor(private fb: FormBuilder) {}

  createForm(): FormGroup<PriceCardForm> {
    return this.fb.group({
      category: ['', Validators.required],
      pricePerMonth: [0, Validators.required],
      description: ['', Validators.required]
    });
  }

  patchForm(form: FormGroup, data: PriceCard) {
    form.patchValue(data);
  }
}
