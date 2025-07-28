import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { LanguageService } from '../../core/services/language.service';
import { CookieService } from 'ngx-cookie-service';
import { CommonModule } from '@angular/common';
import { MnDropdownComponent } from '../../Component/dropdown'; // ⬅️ important

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterModule, TranslateModule, CommonModule, MnDropdownComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  providers: [LanguageService]
})
export class HomeComponent implements OnInit {
  cookieValue: string = '';
  flagvalue: string = 'assets/images/flags/20/us.svg';

  listLang = [
    { text: 'English', flag: 'assets/images/flags/20/us.svg', lang: 'en' },
    { text: 'French', flag: 'assets/images/flags/20/fr.svg', lang: 'fr' }
  ];

  constructor(
    public translate: TranslateService,
    public languageService: LanguageService,
    private cookieService: CookieService
  ) {
    translate.setDefaultLang('fr');
  }

  ngOnInit(): void {
    this.cookieValue = this.cookieService.get('lang');
    const val = this.listLang.find(x => x.lang === this.cookieValue);
    this.flagvalue = val ? val.flag : 'assets/images/flags/20/us.svg';
  }

  setLanguage(text: string, lang: string, flag: string) {
    this.flagvalue = flag;
    this.cookieValue = lang;
    this.languageService.setLanguage(lang);
  }
}
