import { Component } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { DataEntryValues, ManualDataShape } from '../../../store/ManualData/manual-data.model';
import { ManualDataService } from '../../../core/services/eventmonapi/manual-data.service';
import { FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { FlatpickrModule } from '../../../Component/flatpickr/flatpickr.module';
import { LucideAngularModule } from 'lucide-angular';
import { PageTitleComponent } from '../../../shared/page-title/page-title.component';
import { CommonModule } from '@angular/common';
import { ResponseResolver } from '../../../core/services/api.service';
import { ListDataComponent } from "../list-data/list-data.component";
import { DataSeries } from '../../../store/Dashboard/dashboard.model';

@Component({
  selector: 'app-add-data',
  standalone: true,
  imports: [PageTitleComponent, FormsModule, NgSelectModule, FlatpickrModule, LucideAngularModule, ListDataComponent],
  templateUrl: './add-data.component.html',
  styleUrl: './add-data.component.scss'
})
export class AddDataComponent {

  dataEntries: DataEntryValues = new DataEntryValues();
  dataEntriesMonthly: DataEntryValues = new DataEntryValues();
  dataShapes: ManualDataShape[] = [];
  selectedShape: ManualDataShape = new ManualDataShape();
  LastValues: DataSeries[] =  [];

  constructor(private apiService: ManualDataService, private apiResolver: ResponseResolver) { }
  ngOnInit(): void {
    this.getManualDataShapes();
  }


  async getManualDataShapes() {
    const query$ = this.apiService.getManualDataShapes("Category:'DataEntry'");
    const data = await this.apiResolver.Process(query$);  
    this.dataShapes = data;
    
  }


  async saveEntries() {
 
    const query$ = this.apiService.saveEntries(this.dataEntries);
    const data = await this.apiResolver.Process(query$);  
    
    let query = `Element:{Name:'${this.selectedShape.name}'}`;
    this.LastValues = [];
    const query2$ = this.apiService.getLastEntries(query);
    this.LastValues = await this.apiResolver.Process(query2$);  
  }


  async saveMonthlyEntries() {
 
    const query$ = this.apiService.saveEntries(this.dataEntries);
    const data = await this.apiResolver.Process(query$);  
    
    let query = `Element:{Name:'${this.selectedShape.name}'}`;
    this.LastValues = [];
    const query2$ = this.apiService.getLastEntries(query);
    this.LastValues = await this.apiResolver.Process(query2$);  
  }

  async onDataShapeChange($event: any) {
    // this.selectedShape.equipment = this.selectedEquipment?.name;
    // this.newStopEvent.template = `$Arret ${this.selectedEquipment?.type}`;

    let query = `Element:{Name:'${this.selectedShape.name}'}`;
    const entriesQuery$ = this.apiService.getEntries(query);
    const query$ = this.apiService.getEntries(query);
    this.dataEntries = await this.apiResolver.Process(query$);
    
    
    let queryMonthly = `Element:{Name:'${this.selectedShape.name}'}`;
    const entriesQueryMonthly$ = this.apiService.getEntries(query);
    const queryMonthly$ = this.apiService.getEntries(query);
    this.dataEntriesMonthly = await this.apiResolver.Process(query$);





    this.LastValues = [];
    const query2$ = this.apiService.getLastEntries(query);
    this.LastValues = await this.apiResolver.Process(query2$);  
    //console.log(this.LastValues);
    
    
  }


  async onValueChange(newValue: any, item: any) {
    console.log(newValue);
    console.log(item);
    //this.itemValue.isSet = true;
    item.isSet = true;
    
    // Optional: Add additional logic based on the new value
    if (newValue === null || newValue === undefined || newValue === '') {
        item.isSet = false; // Reset if value becomes empty
    }
  }
}
