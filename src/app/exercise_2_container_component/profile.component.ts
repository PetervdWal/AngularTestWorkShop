import {Component, input, output} from '@angular/core';

@Component({
  selector: 'app-profile',
  templateUrl: 'profile.component.html'
})
export class ProfileComponent{
  name = input.required<string>()
  age = input<number>(20);

  profileClicked = output<string>();

  onProfileClick() {
    this.profileClicked.emit(this.name());
  }
}
