import {Component, input} from '@angular/core';

@Component({
  selector: 'app-profile',
  templateUrl: 'profile.component.html'
})
export class ProfileComponent{
  name = input.required<string>()
  age = input<number>(20);
}
