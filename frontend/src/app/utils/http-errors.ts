import { HttpErrorResponse } from "@angular/common/http";

export function getHttpErrorMessage(error: unknown, forbiddenMessage?: string): string {
  if (!(error instanceof HttpErrorResponse)) {
    return 'An unexpected error occurred. Please try again.';
  }
  switch (error.status) {
    case 0:   return 'Unable to connect to the server. Please check your connection.';
    case 401: return 'Your session has expired. Please log in again.';
    case 403: return error.error?.message ?? forbiddenMessage ?? 'You do not have permission to do this.';
    case 500: return 'Something went wrong on the server. Please try again later.';
    default:  return error.error?.message ?? 'Please check the information provided.';
  }
}