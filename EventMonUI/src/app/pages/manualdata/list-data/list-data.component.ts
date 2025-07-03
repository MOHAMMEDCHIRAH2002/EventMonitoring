import { Component, Input } from '@angular/core';
import { DataSeries, TableRow } from '../../../store/Dashboard/dashboard.model';
import { ColumnMode, NgxDatatableModule } from '@siemens/ngx-datatable';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-list-data',
  standalone: true,
  imports: [CommonModule, NgxDatatableModule, LucideAngularModule],
  templateUrl: './list-data.component.html',
  styleUrl: './list-data.component.scss'
})
export class ListDataComponent {

  @Input() LastValues: DataSeries[];

  tableRows: TableRow[] = [];
  columns: any[] = [];
  loading = false;
  columnMode = ColumnMode.force;

  ngOnInit() {
    this.loading = true;

    //this.tableRows = [];
    // Initialize columns with metadata columns
    this.columns = [
      { name: 'Name', prop: 'name' }
    ];
    //console.log(this.LastValues);
    // If we have data, process it
    if (this.LastValues?.length > 0) {
      // Assuming all DataSeries have the same keys in their DataPoints
      // Get the keys from the first DataSeries
      const firstSeries = this.LastValues[0];

      if (firstSeries && firstSeries.values.length > 0) {
        firstSeries.values.forEach((dataPoint, index) => {
          this.columns.push({
            name: dataPoint.key,
            prop: `${dataPoint.key}_${index}`
          });
        });
      }

      // Transform DataSeries array into rows for the table
      this.tableRows = this.LastValues.map(series => {
        const row: TableRow = {
          name: series.name,
          uom: series.uom,
          description: series.description
        };

        // Add each DataPoint value as a property using its key
        series.values.forEach((dataPoint, index) => {
          row[`${dataPoint.key}_${index}`] = dataPoint.value;
        });

        return row;
      });
    }

    this.loading = false;
  }

  formatValue(value: any): string {
    if (typeof value === 'string') {
      // Remplacer la virgule par un point si c'est un nombre
      const normalized = value.replace(',', '.');
      const num = parseFloat(normalized);

      if (!isNaN(num)) {
        const truncated = Math.floor(num * 100) / 100;
        return truncated.toFixed(2);
      }
    } else if (typeof value === 'number') {
      const truncated = Math.floor(value * 100) / 100;
      return truncated.toFixed(2);
    }

    return value;
  }





}
