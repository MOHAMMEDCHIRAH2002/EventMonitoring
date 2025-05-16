import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { ApexChart, ApexXAxis, ApexStroke, ApexDataLabels, ApexYAxis, ChartComponent, NgApexchartsModule, ApexTitleSubtitle, ApexOptions } from 'ng-apexcharts';
import { ApiService } from '../../core/services/api.service';
import { DataSeries } from '../../store/Dashboard/dashboard.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-availability-chart',
  standalone: true,
  imports: [CommonModule, NgApexchartsModule],
  templateUrl: './availability-chart.component.html',
  styleUrl: './availability-chart.component.scss'
})
export class AvailabilityChartComponent  implements OnInit , OnChanges {
  @Input() data: DataSeries | null = null;
  
  chartOptions!: Partial<ApexOptions>;

  constructor() {}

  ngOnInit() {
    if (this.data) {
      this.updateChart(this.data);
    }
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['data'] && changes['data'].currentValue) {
      this.updateChart(changes['data'].currentValue);
    }
  }
  
  private updateChart(data: DataSeries) {
    //console.log(data.name);
    this.chartOptions = {
      series: [{
        name: data.name,
        data: data.values.map(v => v.value)
      }],
      chart: { type: 'line', height: 500 },
      markers: {
        size: 1
      },
      xaxis: { categories: data.values.map(v => v.key) },
      stroke: { curve: 'straight' },
      dataLabels: { enabled: false },
      yaxis: { title: { text: data.uom } },

      title: {
        text: data.name,
        align: 'left'
      },
    };
  }
}
