import {Component, inject, input} from '@angular/core';
import {ProfileComponent} from './profile.component';
import {ProfileService} from './profile.service';
import {ProfileModel} from './profile.model';
import { toSignal } from "@angular/core/rxjs-interop";

@Component({
  selector: 'app-profile-container',
  imports: [
    ProfileComponent,
  ],
  templateUrl: 'profile-container.component.html'
})
export class ProfileContainerComponent {
  #profileService = inject(ProfileService)
  profile = toSignal<ProfileModel>(this.#profileService.getProfile())
}
