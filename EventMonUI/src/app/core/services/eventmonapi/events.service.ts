import { Injectable } from '@angular/core';
import { ApiSettings } from '../../helpers/api-settings';
import { HttpClient } from '@angular/common/http';
import { EnumDetails, Equipment, EventQuery, StopCause, StopEvent, StopType } from '../../../store/Events/events.model';
import { BehaviorSubject, Observable, map, of } from 'rxjs';
import { ApiService } from '../api.service';
import { Result } from '../../common/result.interface';

@Injectable({
  providedIn: 'root'
})
export class EventsOldService {

  private sysSettings: ApiSettings;
  constructor(private http: HttpClient) {
    this.sysSettings = new ApiSettings();
  }

  public FindEvents(queryParams: EventQuery): Observable<StopEvent[]> {
    const queryString = new URLSearchParams(this.ToRecordString(queryParams)).toString()
    const url = `${this.sysSettings.piwebapiurl}/${this.sysSettings.events}?${queryString}`;
    return this.http.get<StopEvent[]>(url);
  }
  public CreateEvent(eventDto: StopEvent): Observable<StopEvent> { 
    const url = `${this.sysSettings.piwebapiurl}/${this.sysSettings.events}`;
    return this.http.post<StopEvent>(url, eventDto);
  }

  public GetEquipments(site: string): Observable<Equipment[]> {  
    const url = `${this.sysSettings.piwebapiurl}/${this.sysSettings.equipments}?site=${site}`;
    return this.http.get<Equipment[]>(url);
  }

  public GetEventTypes(equipmentType: string): Observable<StopType[]> {  
    const url = `${this.sysSettings.piwebapiurl}/${this.sysSettings.types}?equipmentType=${equipmentType}`;
    return this.http.get<StopType[]>(url);
  }

  public GetEventCauses(eventType:string, equipmentType: string): Observable<StopCause[]> {  
    const url = `${this.sysSettings.piwebapiurl}/${this.sysSettings.causes}?equipmentType=${equipmentType}&eventType=${eventType}`;
    return this.http.get<StopCause[]>(url);
  }

  private ToRecordString<T>(obj: T): Record<string, string> {
    return obj as unknown as Record<string, string>;  
  }
}


@Injectable({
  providedIn: 'root'
})
export class EventsService extends ApiService {

  private sysSettings: ApiSettings;

  private eventsSubject: BehaviorSubject<StopEvent> = new BehaviorSubject<StopEvent>(null);
  public eventToEdit$: Observable<StopEvent> = this.eventsSubject.asObservable();


  updateEvents(events: StopEvent): void {
    this.eventsSubject.next(events);
  }

  getEventById(id: string): StopEvent | undefined {
     const currentEvenet= this.eventsSubject.getValue();
   return  currentEvenet.id==id ? currentEvenet : undefined
  }

  constructor(http: HttpClient) {
    super(http);
    this.sysSettings = new ApiSettings();
  }
 
  public FindEvents(queryParams: EventQuery): Observable<Result<StopEvent[]>> {
    const queryString = new URLSearchParams(this.ToRecordString(queryParams)).toString()
    const url = `${this.sysSettings.piwebapiurl}/${this.sysSettings.events}?${queryString}`;
    return this.get<StopEvent[]>(url);
  }

  public GetEvent(eventId: string): Observable<Result<StopEvent>> {    
    const url = `${this.sysSettings.piwebapiurl}/${this.sysSettings.events}/${eventId}`;
    return this.get<StopEvent>(url);
  }

  public CreateEvent(eventDto: StopEvent): Observable<Result<StopEvent>> { 
    const url = `${this.sysSettings.piwebapiurl}/${this.sysSettings.events}`;
    return this.post<StopEvent>(url, eventDto);
  }

  public UpdateEvent(eventDto: StopEvent): Observable<Result<StopEvent>> { 
    const url = `${this.sysSettings.piwebapiurl}/${this.sysSettings.events}/${eventDto.id}`;
    return this.post<StopEvent>(url, eventDto);
  }

  public DeleteEvent(eventId: string): Observable<Result<boolean>> { 
    const url = `${this.sysSettings.piwebapiurl}/${this.sysSettings.events}/${eventId}`;
    return this.deleteData(url);
  }

  public GetEquipments(site: string): Observable<Result<Equipment[]>> {  
    const url = `${this.sysSettings.piwebapiurl}/${this.sysSettings.equipments}?site=${site}`;
    return this.get<Equipment[]>(url);
  }


  public GetEventCategories(equipmentType: string): Observable<Result<EnumDetails[]>> {  
    const url = `${this.sysSettings.piwebapiurl}/${this.sysSettings.categories}?equipmentType=${equipmentType}`;
    return this.get<EnumDetails[]>(url);
  }

  public GetEventTypes(eventCategory:string, equipmentType: string): Observable<Result<StopType[]>> {  
    const url = `${this.sysSettings.piwebapiurl}/${this.sysSettings.types}?equipmentType=${equipmentType}&eventCategory=${eventCategory}`;
    return this.get<StopType[]>(url);
  }

  public GetEventCauses(eventType:string, equipmentType: string): Observable<Result<StopCause[]>> {  
    const url = `${this.sysSettings.piwebapiurl}/${this.sysSettings.causes}?equipmentType=${equipmentType}&eventType=${eventType}`;
    return this.get<StopCause[]>(url);
  }

  // private ToRecordString<T>(obj: T): Record<string, string> {
  //   return obj as unknown as Record<string, string>;  
  // }
}

