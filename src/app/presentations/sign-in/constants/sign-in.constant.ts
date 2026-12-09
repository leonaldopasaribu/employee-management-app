import { Validators } from '@angular/forms';

export const SIGN_IN_FORM_RULES = {
  username: ['', [Validators.required]],
  password: ['', [Validators.required]],
  rememberMe: [false],
};
