import { FormControl } from "@angular/forms";

export interface ProfileFormModel {
  name: FormControl<string | null>,
  age: FormControl<number | null>
}

export interface ProfileModel {
  name: string,
  age: number
}
