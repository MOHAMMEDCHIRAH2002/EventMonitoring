import { Injectable } from '@angular/core';
import Swal from 'sweetalert2';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  constructor() { }


  public showError(errorMessage: string) {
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
}
