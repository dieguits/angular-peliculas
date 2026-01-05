import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function firstLetterUpperCase(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = <string>control.value;

    if (!value) return null;
    if (value.length === 0) return null;

    const firstValue = value[0];
    if (firstValue !== firstValue.toUpperCase()) {
      return {
        firstLetterUpperCase: {
          message: 'Fist letter must be UpperCase',
        },
      };
    }

    return null;
  };
}

export function noFutureDates(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const SelectedDate = new Date(control.value);
    const today = new Date();

    if (SelectedDate > today) {
      return {
        future: {
          message: 'The date selected must be before today',
        },
      };
    }

    return null;
  };
}
