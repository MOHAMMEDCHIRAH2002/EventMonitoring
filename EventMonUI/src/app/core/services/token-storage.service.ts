import { Injectable } from '@angular/core';
import { AuthService } from './auths.service';
import { Observable, tap } from 'rxjs';
import { jwtDecode } from 'jwt-decode';
import { Router } from '@angular/router';

const TOKEN_KEY = 'token';
const USER_KEY = 'currentUser';
const ROLES_KEY = 'currentRoles';
export interface JwtPayload {
  [key: string]: any;
  "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"?: string | string[];
}



@Injectable({
  providedIn: 'root'
})
export class TokenStorageService {
  constructor(private authService: AuthService, private router: Router) { }


  public signIn(): Observable<any> {
    return this.authService.getToken().pipe(
      tap((response: any) => {
        this.saveToken(response.token);
        this.saveUser(response);
        this.saveRoles(response.token);
      })
    );
  }

  private getRoles(token: string): string[] {
    
    if (!token) return [];    
    if(this.isTokenExpired()) return [];
    // const payload = JSON.parse(atob(token.split('.')[1]));
    // const roleClaim = "http://schemas.microsoft.com/ws/2008/06/identity/claims/role";
    // return payload[roleClaim] ? (Array.isArray(payload[roleClaim]) ? payload[roleClaim] : [payload[roleClaim]]) : [];


    try {
      const decoded = jwtDecode<JwtPayload>(token);
      const roles = decoded["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];
      return roles ? (Array.isArray(roles) ? roles : [roles]) : [];
    } catch (error) {
      console.error('Error decoding token:', error);
      return [];
    }
  }

  signOut(): void {
    sessionStorage.clear();
    this.router.navigate(['/account-login']);
  }

  isTokenExpired(): boolean {
    const token = this.getToken();
    if (!token) return true;
    
    const decoded: any = jwtDecode(token);
    const expirationTime = decoded.exp * 1000; // Convert to milliseconds
    return Date.now() > expirationTime;
  }

  public saveToken(token: string): void {
    sessionStorage.removeItem(TOKEN_KEY);
    sessionStorage.setItem(TOKEN_KEY, token);
  }

  public saveRoles(token: string): void {
    const roles = JSON.stringify(this.getRoles(token));
    sessionStorage.removeItem(ROLES_KEY);
    sessionStorage.setItem(ROLES_KEY , roles);
  }

  public hasRole(role: string): boolean {
    const roles = JSON.parse(sessionStorage.getItem(ROLES_KEY));
    return roles.includes(role);
  }
 
  hasAnyRole(requiredRoles: string[]): boolean {
    const roles = JSON.parse(sessionStorage.getItem(ROLES_KEY));
    return requiredRoles.some(role => roles.includes(role));
  }
  public getToken(): string | null {
    return sessionStorage.getItem(TOKEN_KEY);
  }

  public saveUser(user: any): void {
    sessionStorage.removeItem(USER_KEY);
    sessionStorage.setItem(USER_KEY, JSON.stringify(user));
  }

  public getUser(): any {
    
    const isexpired = this.isTokenExpired();
    const user = sessionStorage.getItem(USER_KEY);
    if (user && !isexpired) {
      return JSON.parse(user);
    }

    return {};
  }
}

