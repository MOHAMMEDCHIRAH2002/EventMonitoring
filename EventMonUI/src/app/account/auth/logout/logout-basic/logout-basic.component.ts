import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { LUCIDE_ICONS, LucideAngularModule, LucideIconProvider, icons } from 'lucide-angular';
import { AuthenticationService } from '../../../../core/services/auth.service';
import { environment } from '../../../../../environments/environment';
import { AuthfakeauthenticationService } from '../../../../core/services/authfake.service';
import { TokenStorageService } from '../../../../core/services/token-storage.service';
import { Store } from '@ngrx/store';
import { login } from '../../../../store/Authentication/authentication.actions';
import { CommonModule } from '@angular/common';
import { MnDropdownComponent } from '../../../../Component/dropdown';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { LanguageService } from '../../../../core/services/language.service';
import { CookieService } from 'ngx-cookie-service';

@Component({
  selector: 'app-logout-basic',
  standalone: true,
  imports: [RouterModule,LucideAngularModule,CommonModule,MnDropdownComponent,TranslateModule],
  templateUrl: './logout-basic.component.html',
  styles: ``,
  providers:[{provide: LUCIDE_ICONS, multi: true, useValue: new LucideIconProvider(icons)},LanguageService]
})
export class LogoutBasicComponent implements OnInit {

  cookieValue: string = '';
  flagvalue: string = 'assets/images/flags/20/us.svg';

  listLang = [
    { text: 'English', flag: 'assets/images/flags/20/us.svg', lang: 'en' },
    { text: 'French', flag: 'assets/images/flags/20/fr.svg', lang: 'fr' }
  ];
    
  ngOnInit(): void {
    this.cookieValue = this.cookieService.get('lang');
    const val = this.listLang.find(x => x.lang === this.cookieValue);
    this.flagvalue = val ? val.flag : 'assets/images/flags/20/us.svg';
  }
    constructor( private authService: AuthenticationService,public router:Router, private authFackservice: TokenStorageService, private store: Store,public translate: TranslateService,
      public languageService: LanguageService,
      private cookieService: CookieService){
        translate.setDefaultLang('fr');
      }
      setLanguage(text: string, lang: string, flag: string) {
        this.flagvalue = flag;
        this.cookieValue = lang;
        this.languageService.setLanguage(lang);
      }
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
