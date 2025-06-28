import {Injectable} from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor() {
  }

  getUserId() {
    const userId = localStorage.getItem('userId');
    if (userId) {
      return Number(userId);
    }
    console.log("No se encontro el id del usuario")
    return  null;

  }

  setUserId( userId :number) {
    localStorage.setItem('userId',userId.toString());
  }

  logout(){
    localStorage.clear();
  }

}
