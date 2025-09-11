import { Injectable } from "@angular/core";
import {ProfileModel} from './profile.model';
import { Observable, of } from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class ProfileService {

  getProfile(): Observable<ProfileModel>{
    return of({
      name: "Henk Bakker",
      age: 20
    })
  }
}
