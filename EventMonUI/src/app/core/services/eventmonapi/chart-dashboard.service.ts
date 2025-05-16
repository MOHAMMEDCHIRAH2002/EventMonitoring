import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ChartDashboardService {

  //private apiUrl = 'https://api.example.com/charts'; 

  constructor(private http: HttpClient) {}

  getChartData(): Observable<any> {
    const mockData = {
      labels: ['Arrêt Programmé', 'Bourrage', 'Coincement'],
      durations: [534.6, 2.6, 2.3], 
      frequencies: [1, 1, 1], 
      mtbfLabels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
      mtbfData: [50, 60, 55, 70, 65], // MTBF data
      availabilityLabels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
      availabilityData: [90, 85, 88, 92, 95], // Availability data
    };
  
    return of(mockData);
  }

}
