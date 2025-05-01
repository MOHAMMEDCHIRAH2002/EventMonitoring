import { CommonModule } from '@angular/common';
import { Component, Input, SimpleChanges } from '@angular/core';
import { ApexOptions, NgApexchartsModule } from 'ng-apexcharts';
import { DataSeries } from '../../store/Dashboard/dashboard.model';

@Component({
  selector: 'app-pareto-chart',
  standalone: true,
  imports: [CommonModule, NgApexchartsModule],
  templateUrl: './pareto-chart.component.html',
  styleUrl: './pareto-chart.component.scss'
})
export class ParetoChartComponent {
  @Input() durationData: DataSeries;
  @Input() countData: DataSeries;
  @Input() title: string = 'Equipment Stop Analysis';

  public chartOptions: Partial<ApexOptions>;

  constructor() {
    this.initChartOptions();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if ((changes['durationData'] && changes['durationData'].currentValue) || 
        (changes['countData'] && changes['countData'].currentValue)) {
      this.updateChart();
    }
  }

  private initChartOptions(): void {
    this.chartOptions  = {
      series: [],
      chart: {
        type: 'bar',
        height: 500,
        stacked: false,
        toolbar: {
          show: true
        }
      },
      plotOptions: {
        bar: {
          horizontal: false,
          columnWidth: '55%',
        }
      },
      stroke: {
        width: [0, 3],
        curve: 'smooth'
      },
      dataLabels: {
        enabled: false
      },
      title: {
        text: this.title,
        align: 'left'
      },
      xaxis: {
        categories: [],
        title: {
          text: 'Causes'
        }
      },
      yaxis: [
        {
          title: {
            text: '',  // Will be populated from durationData.Uom
          }
        },
        {
          opposite: true,
          title: {
            text: '',  // Will be populated from countData.Uom
          }
        }
      ],
      tooltip: {
        shared: true,
        intersect: false
      },
      legend: {
        position: 'top'
      },
      colors: ['#008FFB', '#FF4560']
    };
  }

  private getSortedData() {
    const combinedData = [];

    // Combine data from both datasets based on causes
    if (this.durationData && this.durationData.values && this.countData && this.countData.values) {
      const durationsMap = new Map();
      this.durationData.values.forEach(pair => {
        durationsMap.set(pair.key, pair.value);
      });

      const countsMap = new Map();
      this.countData.values.forEach(pair => {
        countsMap.set(pair.key, pair.value);
      });

      // Create combined array
      for (const [cause, duration] of durationsMap.entries()) {
        combinedData.push({
          cause,
          duration: Number(duration) || 0,
          count: Number(countsMap.get(cause)) || 0
        });
      }

      // Sort by duration descending
      combinedData.sort((a, b) => b.duration - a.duration);
    }

    return combinedData;
  }

  private updateChart(): void {
    if (!this.durationData || !this.countData) return;

    // Sort data by duration in descending order
    const sortedData = this.getSortedData();
    
    // Extract categories (causes) and values
    const categories = sortedData.map(item => item.cause);
    const durations = sortedData.map(item => item.duration);
    const counts = sortedData.map(item => item.count);

    // Update chart options
    this.chartOptions.xaxis = {
      ...this.chartOptions.xaxis,
      categories: categories
    };

    // Update y-axis titles
    this.chartOptions.yaxis = [
      {
        title: {
          text: this.durationData.uom || 'Duration'
        }
      },
      {
        opposite: true,
        title: {
          text: this.countData.uom || 'Count'
        }
      }
    ];

    // Update chart title
    this.chartOptions.title = {
      ...this.chartOptions.title,
      text: this.title || 'Equipment Stop Analysis'
    };

    // Update series data
    this.chartOptions.series = [
      {
        name: this.durationData.name || 'Duration',
        type: 'column',
        data: durations
      },
      {
        name: this.countData.name || 'Count',
        type: 'line',
        data: counts
      }
    ];
  }
}
