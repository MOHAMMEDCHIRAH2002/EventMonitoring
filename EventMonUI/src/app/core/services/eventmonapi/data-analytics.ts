import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ManualDataShape } from '../../../store/ManualData/manual-data.model';
import { Result } from '../../common/result.interface';
import { ApiSettings } from '../../helpers/api-settings';
import { ApiService } from '../api.service';
import { Equipment, EventQuery } from '../../../store/Events/events.model';
import { DataSeries } from '../../../store/Dashboard/dashboard.model';

@Injectable({
  providedIn: 'root'
})
export class DataAnalyticsService extends ApiService {

  private sysSettings: ApiSettings;
  constructor(http: HttpClient) {
    super(http)
    this.sysSettings = new ApiSettings();
  }

  public GetEquipments(site: string): Observable<Result<Equipment[]>> {  
    const url = `${this.sysSettings.piwebapiurl}/${this.sysSettings.equipments}?site=${site}`;
    return this.get<Equipment[]>(url);
  }

  public GetAvailability(queryParams: EventQuery): Observable<Result<DataSeries>> {    
    const queryString = new URLSearchParams(this.ToRecordString(queryParams)).toString()
    const url = `${this.sysSettings.piwebapiurl}/${this.sysSettings.analyticsavailability}?${queryString}`;
    return this.get<DataSeries>(url);
  }

  public GetPareto(queryParams: EventQuery): Observable<Result<DataSeries[]>> {    
    const queryString = new URLSearchParams(this.ToRecordString(queryParams)).toString()
    const url = `${this.sysSettings.piwebapiurl}/${this.sysSettings.analyticspareto}?${queryString}`;
    return this.get<DataSeries[]>(url);
  }
}
