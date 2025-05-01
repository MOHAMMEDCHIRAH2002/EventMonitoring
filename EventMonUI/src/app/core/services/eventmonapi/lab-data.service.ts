import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ApiSettings } from '../../helpers/api-settings';
import { Observable } from 'rxjs/internal/Observable';
import { DataEntryValues, ManualDataShape } from '../../../store/ManualData/manual-data.model';
import { map } from 'rxjs';
import { LabDataCriteriaTable, LabDataEntry, LabDataQuery, LabDataShape } from '../../../store/LabData/lab-data.model';
import { ApiService } from '../api.service';
import { Constructable, Result, SideFunc, SideFuncOne } from '../../common/result.interface';

@Injectable({
  providedIn: 'root'
})
export class LabDataService extends ApiService {

  private sysSettings: ApiSettings;
  constructor(http: HttpClient) {
    super(http);
    this.sysSettings = new ApiSettings();
  }

  public getDataShapes(query: string): Observable<Result<LabDataShape[]>> {
    const encodedQuery = encodeURIComponent(query);
    const url = `${this.sysSettings.piwebapiurl}/${this.sysSettings.labdatashapes}?query=${encodedQuery}`;
    return this.get<LabDataShape[]>(url);//.pipe(map(res => Object.assign(new ManualDataShape()[], res as ManualDataShape[])));
  }

  public getDataTableCriteria(query: string): Observable<Result<LabDataCriteriaTable>> {    
    const encodedQuery = encodeURIComponent(query);
    const url = `${this.sysSettings.piwebapiurl}/${this.sysSettings.labdatacriterias}?query=${encodedQuery}`;
    return this.get<LabDataCriteriaTable>(url);//.pipe(map(res => Object.assign(new ManualDataShape()[], res as ManualDataShape[])));
  }

  public getEntries(query: LabDataQuery): Observable<Result<LabDataEntry[]>> {
    // Encode the query string to ensure it's safe to include in a URL
    const queryString = new URLSearchParams(this.ToRecordString(query)).toString()
    const encodedQuery = encodeURIComponent(queryString);
    const url = `${this.sysSettings.piwebapiurl}/${this.sysSettings.labdataentries}?${queryString}`;
    return this.get<LabDataEntry[]>(url);//.pipe(map(res => new DataEntryValues(res)));
  }

  public getEntry(query: string): Observable<Result<LabDataEntry>> {
    // Encode the query string to ensure it's safe to include in a URL
    const encodedQuery = encodeURIComponent(query);
    const url = `${this.sysSettings.piwebapiurl}/${this.sysSettings.labdataentry}?query=${encodedQuery}`;
    return this.get<LabDataEntry>(url).pipe(map(this.MapToNew(LabDataEntry)));
  }


  public saveEntries(entries: LabDataEntry[]): Observable<Result<any>> {
    const url = `${this.sysSettings.piwebapiurl}/${this.sysSettings.labdataentries}`;
    return this.post(url, entries);
  }


  
}
