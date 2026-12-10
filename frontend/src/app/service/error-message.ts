import { HttpErrorResponse } from '@angular/common/http';

// Turns an HTTP error into a message the user can read.
// The backend (GlobalExceptionHandler) always answers: { status, message, erreurs? }
export function getErrorMessage(error: HttpErrorResponse): string {
  // status 0 = no answer at all; 500 without a JSON body = the proxy could not reach Spring Boot
  const pasDeReponseJson = typeof error.error !== 'object' || error.error === null;
  if (error.status === 0 || (error.status >= 500 && pasDeReponseJson)) {
    return 'Le serveur est injoignable. Vérifiez que le backend Spring Boot est démarré (port 8080).';
  }
  if (error.status === 404) {
    return 'Ressource introuvable : ' + (error.error?.message ?? 'elle n\'existe pas ou a été supprimée.');
  }

  let message = error.error?.message ?? 'Erreur ' + error.status;

  // 400 "Donnees invalides" -> the backend also lists each wrong field
  const erreurs = error.error?.erreurs;
  if (erreurs) {
    message += ' : ' + Object.values(erreurs).join(', ');
  }
  return message;
}
