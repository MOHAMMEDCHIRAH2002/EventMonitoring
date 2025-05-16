import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../../store/Authentication/auth.models';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  user!: User;

  private apiUrl = environment.apiUrl; 
  // private apiUrl = 'https://appcimat.bizopsdev.com/api'; 
  //private apiUrl = '/api'; 
  constructor(private http: HttpClient) { }

  getToken(): Observable<any> {
    return this.http.get(`${this.apiUrl}/api/auth/token`, { withCredentials: true });
  }
}
