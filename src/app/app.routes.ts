import {Routes} from '@angular/router';
import {ProfileContainerComponent} from './exercise_1_presentational_component/profile-container.component';
import {PriceContainerComponent} from './example/price-container.component';


export const routes: Routes = [
  {
    path: 'exercise-1',
    component: ProfileContainerComponent
  },
  {
    path: 'example-2',
    component: PriceContainerComponent,
  }
];
