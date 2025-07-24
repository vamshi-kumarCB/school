
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Login } from '../models/login';
import { Token } from '../models/token';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private httpclient:HttpClient) { }

  doLogin(payload:Login):Observable<Token>{
    return this.httpclient.post<Token>("https://login-1-nkji.onrender.com/login",payload);
  }
}
