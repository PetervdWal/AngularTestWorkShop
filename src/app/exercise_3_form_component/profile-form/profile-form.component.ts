import { Component, input } from "@angular/core";
import {ProfileFormModel} from './profile-form.model';
import { FormGroup, ReactiveFormsModule} from "@angular/forms";

@Component({
 selector: 'app-profile-form',
  standalone: true,
 templateUrl: './profile-form.component.html',
  styleUrls: ['./profile-form.component.css'],
  imports: [ReactiveFormsModule]
})
export class ProfileFormComponent {
  profileForm = input.required<FormGroup<ProfileFormModel>>()
}
