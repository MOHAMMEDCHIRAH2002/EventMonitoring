import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, firstValueFrom, map, of, switchMap, tap } from 'rxjs';
import { validateHeaderName } from 'http';
import { Constructable, Result, SideFunc, SideFuncOne } from '../common/result.interface';
import { ToastrService } from 'ngx-toastr';
import Swal from 'sweetalert2';
import { environment } from '../../../environments/environment';



export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';

@Injectable({ providedIn: 'root' })
export class ApiService {


  constructor(private http: HttpClient) { }

  get apiUrl(): string {
    return environment.apiUrl;
  }
  

  get<T>(url: string): Observable<TypedResult<T>> {
  return this.http.get<Result<T>>(url).pipe(
    map(res => ({ ...res, method: 'GET' as HttpMethod })),
    catchError(error => this.handleError<T>(error, 'GET'))
  );
}

  put<T>(url: string, body: any): Observable<TypedResult<T>> {
  return this.http.put<Result<T>>(url, body).pipe(
    map(res => ({ ...res, method: 'PUT' as HttpMethod })),
    catchError(error => this.handleError<T>(error, 'PUT'))
  );
}

  post<T>(url: string, body: any): Observable<TypedResult<T>> {
  return this.http.post<Result<T>>(url, body).pipe(
    map(res => ({ ...res, method: 'POST' as HttpMethod })),
    catchError(error => this.handleError<T>(error, 'POST'))
  );
}

  // Add methods for POST, DELETE, etc.

  private handleError<T>(error: HttpErrorResponse, method: HttpMethod): Observable<TypedResult<T>> {
  const errMsg = error.error.error || error.message || 'An unknown error occurred';
  return of({ error: errMsg, isSuccess: false, method } as TypedResult<T>);
}



  deleteData<T>(url: any): Observable<TypedResult<T>> {
  return this.http.delete<Result<T>>(url).pipe(
    map(res => ({ ...res, method: 'DELETE' as HttpMethod })),
    catchError(error => this.handleError<T>(error, 'DELETE'))
  );
}

  protected MapToNew<T>(Ctor: Constructable<T>): SideFuncOne<Result<T>> {
    return (res: Result<T>): Result<T> => {
      //let ;
      if (res.isSuccess) {
        res.value = this.createInstance(Ctor, res.value);
      }
      return res;
    }
  }

  protected createInstance<T>(Ctor: Constructable<T>, ...args: any[]): T {
    return new Ctor(...args);
  }

  public ToRecordString<T>(obj: T): Record<string, string> {
    return obj as unknown as Record<string, string>;
  }
}

@Injectable({ providedIn: 'root' })

export class ResponseResolver {
  constructor(public toastService: ToastrService) { }

  public Resolve<T>(source$: Observable<TypedResult<T>>): Observable<T> {
    let result$ = of(null).pipe(
      tap(this.closeAlert),
      tap(this.showLoading),
      switchMap(() => source$),
      tap(this.closeAlert),
      map(this.handleResponse(this.showError))
    )
    //= source$
    return result$;
  }

  public async Process<T>(source$: Observable<TypedResult<T>>): Promise<T> {
    let resultQuery$ = this.Resolve(source$);
    return firstValueFrom(resultQuery$);
  }
  
  private handleResponse<T>(onError: any): SideFunc<TypedResult<T>, T> {
    return (response: TypedResult<T>) => {
      const showToast = response.method !== 'GET';

      if (response.isSuccess) {
        if (showToast) {
          this.toastService.success('Succès', '', {
            timeOut: 3000,
            positionClass: 'toast-top-right',
            closeButton: true
          });
        }
        return response.value as T;
      } else {
        const errorMsg = response.error || 'Une erreur est survenue.';
          this.toastService.error(errorMsg, 'Erreur', {
            timeOut: 5000,
            positionClass: 'toast-top-right',
            closeButton: true
          });
        

        if (onError) onError(errorMsg);
        return null;
      }
    };
  }

  private showError(errorMessage: string) {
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

export interface TypedResult<T> extends Result<T> {
  method?: HttpMethod;
}







