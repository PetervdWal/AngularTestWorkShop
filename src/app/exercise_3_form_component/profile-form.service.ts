import { Injectable } from "@angular/core";
import {FormControl, FormGroup, Validators } from "@angular/forms";
import {ProfileFormModel, ProfileModel} from './profile-form/profile-form.model';

@Injectable({
  providedIn: "root"
})
export class ProfileFormService {
  build(){
    return new FormGroup<ProfileFormModel>({
      name: new FormControl<string | null>(null, [Validators.required, Validators.pattern(/^([^0-9]*)$/
      )]),
      age: new FormControl<number | null>(null, [Validators.required])
    })
  }
}
