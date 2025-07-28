import { Component, OnInit } from '@angular/core';
import { LUCIDE_ICONS, LucideAngularModule, LucideIconProvider, icons } from 'lucide-angular';
import { Store } from '@ngrx/store';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { login } from '../../store/Authentication/authentication.actions';
import { AuthenticationService } from '../../core/services/auth.service';
import { AuthService } from '../../core/services/auths.service';
import { TokenStorageService } from '../../core/services/token-storage.service';
import { MnDropdownComponent } from '../../Component/dropdown';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { LanguageService } from '../../core/services/language.service';
import { CookieService } from 'ngx-cookie-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [LucideAngularModule, FormsModule, ReactiveFormsModule,CommonModule,MnDropdownComponent,TranslateModule],
  templateUrl: './login.component.html',
  styles: ``,
  providers: [{ provide: LUCIDE_ICONS, multi: true, useValue: new LucideIconProvider(icons) },LanguageService]

})
export class LoginComponent implements OnInit {

  cookieValue: string = '';
  flagvalue: string = 'assets/images/flags/20/us.svg';

  listLang = [
    { text: 'English', flag: 'assets/images/flags/20/us.svg', lang: 'en' },
    { text: 'French', flag: 'assets/images/flags/20/fr.svg', lang: 'fr' }
  ];

  
  // Login Form
  loginForm!: UntypedFormGroup;
  submitted = false;
  fieldTextType!: boolean;
  error = '';
  returnUrl!: string;
  a: any = 10;
  b: any = 20;
  toast!: false;

  // set the current year
  year: number = new Date().getFullYear();

  // tslint:disable-next-line: max-line-length
  constructor(private formBuilder: UntypedFormBuilder,
    private router: Router,
    private store: Store,
    private authenticationService: TokenStorageService,
    public translate: TranslateService,
    public languageService: LanguageService,
    private cookieService: CookieService
  ) {
    translate.setDefaultLang('fr');
    if (this.authenticationService.getUser()) {
      this.router.navigate(['/']);
    }
  }
  ngOnInit(): void {
    if (sessionStorage.getItem('currentUser')) {
      this.router.navigate(['/']);
    }
    /**
     * Form Validatyion
     */
    this.loginForm = this.formBuilder.group({
      email: ['admin@cimat.test', [Validators.required, Validators.email]],
      password: ['123456', [Validators.required]],
    });

    this.cookieValue = this.cookieService.get('lang');
    const val = this.listLang.find(x => x.lang === this.cookieValue);
    this.flagvalue = val ? val.flag : 'assets/images/flags/20/us.svg';
  }

  setLanguage(text: string, lang: string, flag: string) {
    this.flagvalue = flag;
    this.cookieValue = lang;
    this.languageService.setLanguage(lang);
  }

  // convenience getter for easy access to form fields
  get f() { return this.loginForm.controls; }

  /**
   * Form submit
   */
  onSubmit() {
    this.submitted = true;
    //this.authenticationService.signIn();
    const email = this.f['email'].value; // Get the username from the form
    const password = this.f['password'].value; // Get the password from the form

    // Login Api
    this.store.dispatch(login({ email: email, password: password }));
  }

  /**
   * Password Hide/Show
   */
  toggleFieldTextType() {
    this.fieldTextType = !this.fieldTextType;
  }
}