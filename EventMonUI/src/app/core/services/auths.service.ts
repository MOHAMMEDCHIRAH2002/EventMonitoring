import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../../store/Authentication/auth.models';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  user!: User;

  private apiUrl = 'http://localhost:8080/evtapi/api'; 
  // private apiUrl = 'https://appcimat.bizopsdev.com/api'; 
  //private apiUrl = '/api'; 
  constructor(private http: HttpClient) { }

  getToken(): Observable<any> {
    return this.http.get(`${this.apiUrl}/auth/token`, { withCredentials: true });
  }
}
