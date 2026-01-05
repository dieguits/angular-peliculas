export const errorValueForm = (controlName: string, form: any) => {
  let message = '';
  Object.keys(form.controls).forEach((control: string) => {
    if (controlName === control) {
      if (form.get(controlName)?.hasError('required')) {
        message = `${controlName} input field is required`;
      }

      if (form.get(controlName)?.hasError('firstLetterUpperCase')) {
        message = form
          .get(controlName)
          ?.getError('firstLetterUpperCase').message;
      }

      if (form.get(controlName)?.hasError('future')) {
        message = 'Date of birth must be before today';
      }
    }
  });

  return message;
};
