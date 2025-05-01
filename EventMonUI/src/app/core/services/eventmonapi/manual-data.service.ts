import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ApiSettings } from '../../helpers/api-settings';
import { Observable } from 'rxjs/internal/Observable';
import { DataEntryValues, ManualDataShape } from '../../../store/ManualData/manual-data.model';
import { map } from 'rxjs';
import { ApiService } from '../api.service';
import { Result } from '../../common/result.interface';
import { DataSeries } from '../../../store/Dashboard/dashboard.model';

@Injectable({
  providedIn: 'root'
})
export class ManualDataService extends ApiService {

  private sysSettings: ApiSettings;
  constructor(http: HttpClient) {
    super(http)
    this.sysSettings = new ApiSettings();
  }

  public getManualDataShapes(query: string): Observable<Result<ManualDataShape[]>> {    
    const encodedQuery = encodeURIComponent(query);
    const url = `${this.sysSettings.piwebapiurl}/${this.sysSettings.shapes}?query=${encodedQuery}`;
    return this.get<ManualDataShape[]>(url);//.pipe(map(res => Object.assign(new ManualDataShape()[], res as ManualDataShape[])));
  }

  public getEntries(query: string): Observable<Result<DataEntryValues>> {
    // Encode the query string to ensure it's safe to include in a URL
    const encodedQuery = encodeURIComponent(query);
    const url = `${this.sysSettings.piwebapiurl}/${this.sysSettings.entries}?query=${encodedQuery}`;
    return this.get<DataEntryValues>(url).pipe(map(this.MapToNew(DataEntryValues)));
  }

  public getLastEntries(query: string): Observable<Result<DataSeries[]>> {
    // Encode the query string to ensure it's safe to include in a URL
    const encodedQuery = encodeURIComponent(query);
    const url = `${this.sysSettings.piwebapiurl}/${this.sysSettings.entries}/last/?query=${encodedQuery}`;
    return this.get<DataSeries[]>(url);
  }

  public saveEntries(entries: DataEntryValues): Observable<Result<any>>{
    const url = `${this.sysSettings.piwebapiurl}/${this.sysSettings.entries}`;
    return this.post(url, entries);
  }
}
