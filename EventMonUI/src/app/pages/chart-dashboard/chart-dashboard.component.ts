import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Chart, ChartConfiguration, registerables } from 'chart.js';
import { ChartDashboardService } from '../../core/services/eventmonapi/chart-dashboard.service';
import { PageTitleComponent } from '../../shared/page-title/page-title.component';
import { Equipment, EventQuery } from '../../store/Events/events.model';
import { DataAnalyticsService } from '../../core/services/eventmonapi/data-analytics';
import { CommonModule } from '@angular/common';
import { FlatpickrModule } from '../../Component/flatpickr/flatpickr.module';
import { FormsModule } from '@angular/forms';
import { LucideAngularModule } from 'lucide-angular';
import { NgSelectModule } from '@ng-select/ng-select';
import { ResponseResolver } from '../../core/services/api.service';
import { NgApexchartsModule } from 'ng-apexcharts';
import { AvailabilityChartComponent } from "../../Component/availability-chart/availability-chart.component";
import { DataSeries } from '../../store/Dashboard/dashboard.model';
import { Options } from 'flatpickr/dist/types/options';
import { ParetoChartComponent } from "../../Component/pareto-chart/pareto-chart.component";
import { TranslateModule } from '@ngx-translate/core';

Chart.register(...registerables);

@Component({
  selector: 'app-chart-dashboard',
  standalone: true,
  imports: [CommonModule, PageTitleComponent, FlatpickrModule, LucideAngularModule, FormsModule, NgSelectModule, NgApexchartsModule, AvailabilityChartComponent, ParetoChartComponent,TranslateModule],
  templateUrl: './chart-dashboard.component.html',
  styleUrl: './chart-dashboard.component.scss'
})
export class ChartDashboardComponent implements OnInit{
  

  availabilityData : DataSeries;
  paretoData : DataSeries[] = [];

  equipments: Equipment[] = []
  selectedEquipment: Equipment | undefined;
  query: EventQuery = {
    endTime: '*',
    startTime: '*-2y',
    equipmentName: 'Broyeur Cru',
    equipmentType: 'Broyeur Cru'
  };

  loaded: boolean = false;
  
  constructor(private chartService: ChartDashboardService, private analyticsService: DataAnalyticsService, private apiResolver: ResponseResolver) {}

  
  async getEquipments() {
    const query$ = this.analyticsService.GetEquipments("");
    this.equipments = await this.apiResolver.Process(query$);    
    this.selectedEquipment = this.equipments[0];  
  }

  ngOnInit(): void {
    this.getEquipments();
  }

  async loadCharts() {
    if(this.selectedEquipment != undefined){
      this.query.equipmentName=this.selectedEquipment.name;
      this.query.equipmentType=this.selectedEquipment.type;
      const query$ = this.analyticsService.GetAvailability(this.query);
      this.availabilityData = await this.apiResolver.Process(query$); 


      const query1$ = this.analyticsService.GetPareto(this.query);
      this.paretoData = await this.apiResolver.Process(query1$); 
      this.loaded = true;
    }
  }

  flatpickrOptions: Options = {
    enableTime: true,
    dateFormat: 'Y-m-d H:i',
    // Enable year selection
    allowInput: true,
    // Allow year navigation through arrows
    nextArrow: '›',
    prevArrow: '‹',
    // Show the month/year dropdown selectors
    showMonths: 1,
    // Allow the user to select multiple years by adding more numbers
    minDate: null,
    maxDate: null,
    // Enable month and year dropdowns
    monthSelectorType: 'dropdown'
  };

 


}
