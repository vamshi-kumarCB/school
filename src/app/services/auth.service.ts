
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private httpclient:HttpClient) { }

  doLogin(payload:any):Observable<any>{
    return this.httpclient.post("https://login-1-nkji.onrender.com/login",payload);
  }
}
