import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  
// const user = localStorage.getItem('userRole');
// if (user === 'admin') {
  return true;
// } 
// else {
//   return false;
// }
};