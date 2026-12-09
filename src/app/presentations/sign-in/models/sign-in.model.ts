import { FormControl } from '@angular/forms';

export interface SignInForm {
  username: FormControl<string | null>;
  password: FormControl<string | null>;
  rememberMe: FormControl<boolean>;
}
