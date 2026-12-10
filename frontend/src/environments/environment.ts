// The services call "/api/..." on the Angular server (port 4200).
// "ng serve" forwards these calls to the Spring Boot backend (port 8080): see proxy.conf.json.
// -> the browser only talks to ONE address, so no CORS configuration is needed in the backend.
export const environment = {
  apiUrl: '/api'
};
