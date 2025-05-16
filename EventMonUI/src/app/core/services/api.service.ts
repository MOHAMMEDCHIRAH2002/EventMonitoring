import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, firstValueFrom, map, of, switchMap, tap } from 'rxjs';
import { validateHeaderName } from 'http';
import { Constructable, Result, SideFunc, SideFuncOne } from '../common/result.interface';
import { ToastrService } from 'ngx-toastr';
import Swal from 'sweetalert2';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })

export class ApiService {
    
   
    constructor(private http: HttpClient) {}

    get apiUrl(): string {
      return environment.apiUrl;
    }
    
    get<T>(url: string): Observable<Result<T>> {
      return this.http.get<Result<T>>(url).pipe(
        catchError(error => this.handleError<T>(error))
      );
    }
  
    put<T>(url: string, body: any): Observable<Result<T>> {
    //   return this.http.put<T>(url, body).pipe(
    //     map(data => ({ value: data, isSuccess: true } as Result<T>)),
    //     catchError(error => this.handleError<T>(error))
    //   );
      return this.http.put<Result<T>>(url,body).pipe(
        catchError(error => this.handleError<T>(error))
      );
    }

    post<T>(url: string, body: any): Observable<Result<T>> {
        return this.http.post<Result<T>>(url,body).pipe(
            catchError(error => this.handleError<T>(error))
          );
      }
  
    // Add methods for POST, DELETE, etc.
  
    private handleError<T>(error: HttpErrorResponse): Observable<Result<T>> {        
      const errMsg = error.error.error || error.message || 'An unknown error occurred';
      return of({ error: errMsg, isSuccess: false } as Result<T>);
    }



    deleteData<T>(url: any): Observable<Result<T>> {
        return this.http.delete<Result<T>>(url);
    }

    protected MapToNew<T>(Ctor: Constructable<T>): SideFuncOne<Result<T>>{
        return  (res: Result<T>) : Result<T> => {
          //let ;
          if (res.isSuccess) {
            res.value = this.createInstance(Ctor, res.value);
          }
          return res;
        }       
      }
    
      protected createInstance<T>(Ctor: Constructable<T>, ...args: any[]):T {
        return new Ctor(...args);
      }

      public ToRecordString<T>(obj: T): Record<string, string> {
        return obj as unknown as Record<string, string>;  
      }
}

@Injectable({ providedIn: 'root' })

export class ResponseResolver {
    constructor(public toastService: ToastrService) {}

    public Resolve<T>(source$: Observable<Result<T>>) : Observable<T> {
        let result$  = of(null).pipe(
            tap(this.closeAlert),
            tap(this.showLoading),
            switchMap(() => source$),
            tap(this.closeAlert),
            map(this.handleResponse(this.showError))
        )
        //= source$
        return result$;
    }

    public async Process<T>(source$: Observable<Result<T>>) : Promise<T> {
        let resultQuery$ =  this.Resolve(source$);
        return firstValueFrom(resultQuery$);        

    }
    private handleResponse<T>(onError: any): SideFunc<Result<T>,T> {
    
        let sideAction = (response: Result<T>) => {
          
          if (response.isSuccess) {
            this.toastService.success('Succes', '', {
                timeOut: 3000,
                positionClass: 'toast-top-right',
                closeButton: true
              });
            return response.value as T;
          } 
          else {                   
            onError(response.error);
          }
          return null
        }
        return sideAction;    
      }
    
      private  showError(errorMessage: string){
        Swal.fire({
          title: 'Oops...',
          text: errorMessage,
          icon: 'error',
          customClass: {
            confirmButton: 'text-white btn bg-custom-500 border-custom-500 hover:text-white hover:bg-custom-600 hover:border-custom-600 focus:text-white focus:bg-custom-600 focus:border-custom-600 focus:ring focus:ring-custom-100 active:text-white active:bg-custom-600 active:border-custom-600 active:ring active:ring-custom-100 dark:ring-custom-400/20',
          },
          buttonsStyling: false,       
          showCloseButton: true
        })
      }
      private showLoading() {
        Swal.fire({
          title: 'Loading...',
          text: 'Please wait while the data is being fetched.',
          allowOutsideClick: false,
          showConfirmButton: false,
          willOpen: () => {
            Swal.showLoading();
          }
        });
      }
    
      private closeAlert() {
        Swal.close();
      }
}


