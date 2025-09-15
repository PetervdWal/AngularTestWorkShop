import {Routes} from '@angular/router';
import {ProfileContainerComponent} from './exercise_1_presentational_component/profile-container.component';
import {ProfileContainerComponent as Exercise2} from './exercise_2_container_component/profile-container.component'
import {PriceContainerComponent} from './example/price-container.component';
import {ProfileFormContainerComponent} from './exercise_3_form_component/profile-form-container.component';
import {PriceFormContainerComponent} from './example/price-form/price-form-container.component';


export const routes: Routes = [
  {
    path: 'exercise-1',
    component: ProfileContainerComponent
  },
  {
    path: 'exercise-2',
    component: Exercise2
  },
  {
    path: 'exercise-3',
    component: ProfileFormContainerComponent
  },
  {
    path: 'example-2',
    component:ProfileContainerComponent ,
  },
  {
    path: 'example-3',
    component: PriceFormContainerComponent
  }
];
