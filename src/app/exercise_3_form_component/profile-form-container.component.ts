import { Component, inject } from "@angular/core";
import {ProfileFormService} from './profile-form.service';
import {ProfileFormComponent} from './profile-form/profile-form.component';

@Component({
  templateUrl: 'profile-form-container.component.html',
  imports: [
    ProfileFormComponent
  ]
})
export class ProfileFormContainerComponent{
  #profileFormService = inject(ProfileFormService);

  profileForm = this.#profileFormService.build();

  constructor() {
    this.saveOnChanges()
  }

  private saveOnChanges() {
    this.profileForm.valueChanges.subscribe(
      (value) => {
        console.log('Saving data', value);
      }
    );
  }
}
