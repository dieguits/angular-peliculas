export function getErrors(obj: any): string[] {
  const error = obj.error.errors;

  let errorMessages: string[] = [];

  for (let key in error) {
    let field = key;
    const messageError = error[key].map(
      (message: string) => `${key}: ${message}`
    );
    errorMessages = errorMessages.concat(messageError);
  }

  return errorMessages;
}
