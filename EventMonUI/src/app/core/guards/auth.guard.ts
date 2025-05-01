import { Injectable } from '@angular/core';
import { Router, CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';

// Auth Services
import { AuthenticationService } from '../services/auth.service';
import { AuthfakeauthenticationService } from '../services/authfake.service';
import { environment } from '../../../environments/environment';
import { TokenStorageService } from '../services/token-storage.service';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {
    constructor(
        private router: Router,
        private authenticationService: AuthenticationService,
        private authFackservice: TokenStorageService
    ) { }

    canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {

        if (environment.defaultauth === 'firebase') {
            const currentUser = this.authenticationService.currentUser();
            if (currentUser) {
                // logged in so return true
                return true;
            }
        } else {
            if (this.authFackservice.isTokenExpired()) {
                this.authFackservice.signOut();               
              }
            const currentUser = this.authFackservice.getUser();
            if (currentUser) {
                // logged in so return true
                return true;
            }          
        }
        // not logged in so redirect to login page with the return url
        this.router.navigate(['/account-login'], { queryParams: { returnUrl: state.url } });
        return false;
    }
}
