import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, ReplaySubject, Subject, filter, firstValueFrom, last, lastValueFrom, map, takeLast } from 'rxjs';
import { DataBusMsg } from '../common/result.interface';

@Injectable({
  providedIn: 'root'
})
export class DataBusService {

  constructor() { }
  
  private messageBus = new ReplaySubject<DataBusMsg<any>>(10);

  emitMessage<T>(message: DataBusMsg<T>): void {
    this.messageBus.next(message);
  }

  emit<T>(value: T, name: string): void {
    this.messageBus.next({name: name, type: "", value: value});
  }
  
  // getMessage<T>(type: string): Observable<DataBusMsg<T>> {
  //   return this.messageBus.asObservable().pipe(
  //     filter((message: DataBusMsg<any>) => message.type === type),
  //     map((message: DataBusMsg<any>) => message as DataBusMsg<T>)
  //   );
  // }

  observe<T>(name: string): Observable<T> {
    return this.messageBus.asObservable().pipe(
      filter((message: DataBusMsg<any>) => message.name === name),
      map((message: DataBusMsg<any>) => message.value as T)
    );
  }

  get<T>(name: string): Promise<T> {
    return firstValueFrom(this.messageBus.asObservable().pipe(
      filter((message: DataBusMsg<any>) => message.name === name),
      map((message: DataBusMsg<any>) => message.value as T)
    ));   
  }

  observeAll(): Observable<DataBusMsg<any>> {
    return this.messageBus.asObservable();
  }

}

