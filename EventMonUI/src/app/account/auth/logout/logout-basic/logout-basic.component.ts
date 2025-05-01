import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { LUCIDE_ICONS, LucideAngularModule, LucideIconProvider, icons } from 'lucide-angular';
import { AuthenticationService } from '../../../../core/services/auth.service';
import { environment } from '../../../../../environments/environment';
import { AuthfakeauthenticationService } from '../../../../core/services/authfake.service';
import { TokenStorageService } from '../../../../core/services/token-storage.service';
import { Store } from '@ngrx/store';
import { login } from '../../../../store/Authentication/authentication.actions';

@Component({
  selector: 'app-logout-basic',
  standalone: true,
  imports: [RouterModule,LucideAngularModule],
  templateUrl: './logout-basic.component.html',
  styles: ``,
  providers:[{provide: LUCIDE_ICONS, multi: true, useValue: new LucideIconProvider(icons)}]
})
export class LogoutBasicComponent {

    
    constructor( private authService: AuthenticationService,public router:Router, private authFackservice: TokenStorageService, private store: Store){}
   /**
   * Logout the user
   */
   logout() {
    if (environment.defaultauth === 'firebase') {
      this.authService.logout();
    } else {
      this.authFackservice.signOut();
    }
    this.store.dispatch(login({ email: 'email', password: 'password' }));

  }
}
