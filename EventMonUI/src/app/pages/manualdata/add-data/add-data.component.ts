import { Component,ViewChild } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { DataEntryValues, ManualDataShape } from '../../../store/ManualData/manual-data.model';
import { ManualDataService } from '../../../core/services/eventmonapi/manual-data.service';
import { FormsModule, NgForm } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { FlatpickrModule } from '../../../Component/flatpickr/flatpickr.module';
import { LucideAngularModule } from 'lucide-angular';
import { PageTitleComponent } from '../../../shared/page-title/page-title.component';
import { CommonModule } from '@angular/common';
import { ResponseResolver } from '../../../core/services/api.service';
import { ListDataComponent } from "../list-data/list-data.component";
import { DataSeries } from '../../../store/Dashboard/dashboard.model';

import { TranslateModule } from '@ngx-translate/core';


@Component({
  selector: 'app-add-data',
  standalone: true,
  imports: [CommonModule, PageTitleComponent, FormsModule, NgSelectModule, FlatpickrModule, LucideAngularModule, ListDataComponent, TranslateModule],
  templateUrl: './add-data.component.html',
  styleUrl: './add-data.component.scss'
})
export class AddDataComponent {

  @ViewChild('dailyForm') dailyFormRef!: NgForm;
  @ViewChild('monthlyForm') monthlyFormRef!: NgForm;


  dataEntries: DataEntryValues = new DataEntryValues();
  dataEntriesMonthly: DataEntryValues = new DataEntryValues();
  dataShapes: ManualDataShape[] = [];
  selectedShape: ManualDataShape = new ManualDataShape();
  LastValues: DataSeries[] = [];
  hasDaily: boolean = false;
  hasMonthly: boolean = false;
  constructor(private apiService: ManualDataService, private apiResolver: ResponseResolver) { }
  ngOnInit(): void {
    this.getManualDataShapes();

    
  // Initialiser la date par défaut à hier
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  this.dataEntries.timeStamp = yesterday.toISOString().split('T')[0]; // format YYYY-MM-DD
  }


  async getManualDataShapes() {
    const query$ = this.apiService.getManualDataShapes("Category:'DataEntry'");
    const data = await this.apiResolver.Process(query$);
    this.dataShapes = data;

  }


  async saveEntries() {

    // Validation améliorée : marquer tous les champs comme touchés pour afficher les erreurs
    if (this.dailyFormRef && this.dailyFormRef.form) {
      Object.keys(this.dailyFormRef.form.controls).forEach(field => {
        const control = this.dailyFormRef.form.controls[field];
        control.markAsTouched({ onlySelf: true });
        control.markAsDirty({ onlySelf: true });
      });
      // Si le formulaire est invalide, on arrête ici
      if (this.dailyFormRef.invalid || this.hasInvalidEnumValues(this.dataEntries.values)) {
        return;
      }
    }

    for (let item of this.dataEntries.values) {
      if (item.type !== 'AFEnumerationValue') {
        const parsedValue = this.parseToNumber(item.value);
        if (parsedValue === null) {
          alert(`Valeur invalide pour le champ "${item.attribute}"`);
          return;
        }
        // Remplacer la valeur par le nombre valide
        item.value = parsedValue;
      }
    }

    const query$ = this.apiService.saveEntries(this.dataEntries);
    const data = await this.apiResolver.Process(query$);

    this.dataEntries.values.forEach(item => {
      if (item.type !== 'AFEnumerationValue' && item.value !== null && item.value !== undefined) {
        item.value =parseFloat(item.value).toFixed(2); // Deux chiffres après la virgule
      }
    });

    let query = `Element:{Name:'${this.selectedShape.name}'} Category:'Données Journallières'`;
    this.LastValues = [];
    const query2$ = this.apiService.getLastEntries(query);
    this.LastValues = await this.apiResolver.Process(query2$);
  }


  async saveMonthlyEntries() {

    // Validation améliorée : marquer tous les champs comme touchés pour afficher les erreurs
    if (this.monthlyFormRef && this.monthlyFormRef.form) {
      Object.keys(this.monthlyFormRef.form.controls).forEach(field => {
        const control = this.monthlyFormRef.form.controls[field];
        control.markAsTouched({ onlySelf: true });
        control.markAsDirty({ onlySelf: true });
      });
      // Si le formulaire est invalide, on arrête ici
      if (this.monthlyFormRef.invalid || this.hasInvalidEnumValues(this.dataEntriesMonthly.values)) {
        return;
      }
    }

    for (let item of this.dataEntriesMonthly.values) {
      if (item.type !== 'AFEnumerationValue') {
        const parsedValue = this.parseToNumber(item.value);
        if (parsedValue === null) {
          alert(`Valeur invalide pour le champ "${item.attribute}"`);
          return;
        }
        // Remplacer la valeur par le nombre valide
        item.value = parsedValue;
      }
    }

    const query$ = this.apiService.saveEntries(this.dataEntriesMonthly);
    const data = await this.apiResolver.Process(query$);

    this.dataEntriesMonthly.values.forEach(item => {
      if (item.type !== 'AFEnumerationValue' && item.value !== null && item.value !== undefined) {
        item.value =parseFloat(item.value).toFixed(2); // Deux chiffres après la virgule
      }
    });

    let query = `Element:{Name:'${this.selectedShape.name}'} Category:'Données Journallières'`;
    this.LastValues = [];
    const query2$ = this.apiService.getLastEntries(query);
    this.LastValues = await this.apiResolver.Process(query2$);
  }

  async onDataShapeChange($event: any) {
    // this.selectedShape.equipment = this.selectedEquipment?.name;
    // this.newStopEvent.template = `$Arret ${this.selectedEquipment?.type}`;

    let query = `Element:{Name:'${this.selectedShape.name}'} Category:'Données Journallières'`;
    //const entriesQuery$ = this.apiService.getEntries(query);
    const query$ = this.apiService.getEntries(query);
    this.dataEntries = await this.apiResolver.Process(query$);
    this.hasDaily = this.dataEntries.values.length > 0;

     if (!this.dataEntries.timeStamp || this.dataEntries.timeStamp.trim() === '') {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    this.dataEntries.timeStamp = yesterday.toISOString().split('T')[0];
  }

    // Initialize enumeration values to 'None' if empty
    if (this.dataEntries.values) {
      this.dataEntries.values.forEach(item => {
        if (item.type === 'AFEnumerationValue' && (!item.value || item.value === '')) {
          item.value = 'None';
          item.isSet = false;
        }
      });
    }

    this.dataEntries.values.forEach(item => {
      if (item.type !== 'AFEnumerationValue' && item.value != null && item.value !== '') {
        const num = this.parseToNumber(item.value.toString());
        if (num !== null) {
          item.value = num.toFixed(2); // Toujours 2 chiffres après la virgule
        }
      }
    });


    let queryMonthly = `Element:{Name:'${this.selectedShape.name}'} Category:'Données Mensuelles'`;
    //const entriesQueryMonthly$ = this.apiService.getEntries(query);
    const queryMonthly$ = this.apiService.getEntries(queryMonthly);
    this.dataEntriesMonthly = await this.apiResolver.Process(queryMonthly$);
    this.hasMonthly = this.dataEntriesMonthly.values.length > 0;

    // Initialize monthly enumeration values to 'None' if empty
    if (this.dataEntriesMonthly.values) {
      this.dataEntriesMonthly.values.forEach(item => {
        if (item.type === 'AFEnumerationValue' && (!item.value || item.value === '')) {
          item.value = 'None';
          item.isSet = false;
        }
      });
    }

    this.dataEntriesMonthly.values.forEach(item => {
      if (item.type !== 'AFEnumerationValue' && item.value != null && item.value !== '') {
        const num = this.parseToNumber(item.value.toString());
        if (num !== null) {
          item.value = num.toFixed(2);
        }
      }
    });

    this.LastValues = [];
    const query2$ = this.apiService.getLastEntries(query);
    this.LastValues = await this.apiResolver.Process(query2$);

    setTimeout(() => {
      if (this.dailyFormRef) {
        this.dailyFormRef.resetForm(this.dataEntries);
      }
      
    }, 0);



  }


  async onValueChange(newValue: any, item: any) {

    item.value = newValue;

    // Handle validation for both enumeration and text inputs
    if (item.type === 'AFEnumerationValue') {
      // For enumeration values, check if 'None' is selected or if value is empty
      if (newValue === null || newValue === undefined || newValue === '' || newValue === 'None') {
        item.isSet = false;
        if (!newValue || newValue === '') {
          item.value = 'None'; // Default to 'None' if empty
        }
      } else {
        item.isSet = true;
      }
    } else {
      // For text inputs
      if (newValue === null || newValue === undefined || newValue === '') {
        item.isSet = false;
      } else {
        item.isSet = true;
      }
    }
  }

  compareEnum = (a: any, b: any) => {
    return a === b;
  }


  isInvalidEnumValue(value: string): boolean {
    const forbidden = ['None', 'Aucun', '', null, undefined];
    return forbidden.includes((value || '').toString().trim());
  }

  hasInvalidEnumValues(values: any[]): boolean {
    return values.some(item =>
      item.type === 'AFEnumerationValue' &&
      this.isInvalidEnumValue(item.value)
    );
  }
  
  parseToNumber(value: any): number | null {
    if (value === null || value === undefined || value === '') return null;
  
    
    const stringValue = value.toString().trim();
  
  
    const numberRegex = /^-?\d+([.,]\d+)?$/;
  
    if (!numberRegex.test(stringValue)) {
      return null; 
    }
  
    
    const normalized = stringValue.replace(',', '.');
  
    return parseFloat(normalized);
  }
  
  


}
