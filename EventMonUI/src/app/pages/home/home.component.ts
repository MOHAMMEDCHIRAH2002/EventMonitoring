import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { LanguageService } from '../../core/services/language.service';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterModule, TranslateModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  providers: [LanguageService]
  
})
export class HomeComponent {
  constructor(
          public translate: TranslateService) {
          translate.setDefaultLang('fr');
      }
}
