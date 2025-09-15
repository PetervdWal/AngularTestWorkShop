import { TestBed } from '@angular/core/testing';
import { PriceFormService, PriceCard } from './price-form.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

/**
 * This service main responsibility is:
 * 1) to create a form(group) with the respective validators.
 * 2) to patch data into the formGroup with the possibility of adding logic there
 * This service is not responsible to ensure the validators work internally for all scenarios
 */
describe('PriceFormService', () => {
  let service: PriceFormService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [PriceFormService, FormBuilder]
    });
    service = TestBed.inject(PriceFormService);
  });

  // 1. Basic service instantiation
  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  // 2. Form is invalid by default
  it('should be invalid by default', () => {
    const form = service.createForm();
    expect(form.valid).toBe(false);
  });

  // 3. Form has required validation errors when fields are empty
  // We check if the errorCode is matched correctly as we expect.
  // This way, we document and validate using tests that the following fields are required
  // Note: for brevity this is one test, but should be 4
  it('should create form with required fields', () => {
    const form = service.createForm();

    form.setValue({ category: '', pricePerMonth: null, description: '' });
    form.markAllAsTouched();

    expect(form.valid).toBe(false);
    expect(form.controls.category.hasError('required')).toBe(true);
    expect(form.controls.pricePerMonth.hasError('required')).toBe(true);
    expect(form.controls.description.hasError('required')).toBe(true);
  });

  // 4. Form is valid when all required fields are filled
  it('should be valid when all required fields are filled', () => {
    const form = service.createForm();
    form.setValue({ category: 'Test', pricePerMonth: 10, description: 'Valid description' });

    expect(form.valid).toBe(true);
    expect(form.controls.category.hasError('required')).toBe(false);
    expect(form.controls.pricePerMonth.hasError('required')).toBe(false);
    expect(form.controls.description.hasError('required')).toBe(false);
  });

  // 5. Patch values into the form
  it('should patch values into the form', () => {
    const form = service.createForm();
    const data: PriceCard = {
      category: 'Business',
      pricePerMonth: 99,
      description: 'For business users.'
    };

    service.patchForm(form, data);
    expect(form.value).toEqual(data);
  });
});
