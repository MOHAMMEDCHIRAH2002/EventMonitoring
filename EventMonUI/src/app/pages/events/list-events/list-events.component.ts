import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, ElementRef, ViewChild } from '@angular/core';
import { PageTitleComponent } from '../../../shared/page-title/page-title.component';
import { Options } from 'flatpickr/dist/types/options';

import { Store } from '@ngrx/store';
import { CountUpModule } from 'ngx-countup';
import { NgxDatatableModule } from '@siemens/ngx-datatable';
import { MDModalModule } from '../../../Component/modals';
import { LUCIDE_ICONS, LucideAngularModule, LucideIconProvider, icons } from 'lucide-angular';
import { NGXPagination } from '../../../Component/pagination';
import { StopEvent, EventQuery, Equipment } from '../../../store/Events/events.model';
import { NgSelectModule } from '@ng-select/ng-select';
import { FormsModule } from '@angular/forms';
import { FlatpickrModule } from '../../../Component/flatpickr/flatpickr.module';
import { ResponseResolver } from '../../../core/services/api.service';
import { ActivatedRoute, Router } from '@angular/router';
import { DataBusService } from '../../../core/services/data-bus.service';
import { ModalService } from '../../../Component/modals/modal.service';
import { EventsService } from '../../../core/services/eventmonapi/events.service';
import { TranslateModule } from '@ngx-translate/core';
//import { ExcelExportService } from '@slickgrid-universal/excel-export';

import flatpickr from 'flatpickr';

@Component({
  selector: 'app-list-events',
  standalone: true,
  imports: [CommonModule, PageTitleComponent, CountUpModule, NgxDatatableModule, MDModalModule, FlatpickrModule, LucideAngularModule, FormsModule, NGXPagination, NgSelectModule, TranslateModule],
  templateUrl: './list-events.component.html',
  styleUrl: './list-events.component.scss',
  providers: [{ provide: LUCIDE_ICONS, multi: true, useValue: new LucideIconProvider(icons) }]
})
export class ListEventsComponent implements OnInit {
  showPagination: boolean = true;
  paginationKey: number = 0;

  currentPage: number = 1;
  itemsPerPage: number = 10;
  totalItems: number = 0;
  startIndex: number = 0;
  endIndex: any;

  equipments: Equipment[] = []
  selectedEquipment: Equipment | undefined;
  allStopEvents: StopEvent[] = [];
  stopEvents: StopEvent[] = [];
  EventToDeleteId: string = "";
  query: EventQuery = {
    endTime: '*',
    startTime: '*-2y',
    equipmentName: 'Broyeur Cru',
    equipmentType: 'Broyeur Cru'
  };
  eventsCount: number = 0;
  constructor(
    private apiService: EventsService,
    private databus: DataBusService,
    private apiResolver: ResponseResolver,
    private router: Router,
    private route: ActivatedRoute,
    private modalsrv: ModalService) { }


  async ngOnInit() {
    // 1. Check sessionStorage for saved time frame AVANT toute initialisation
    const savedStartTime = localStorage.getItem('events_startTime');
    const savedEndTime = localStorage.getItem('events_endTime');

    this.query.startTime = savedStartTime || '*-2y';
    this.query.endTime = savedEndTime || '*';

    // Charger les équipements ensuite
    await this.getEquipments();

    // Appliquer les query params si présents
    const params = this.route.snapshot.queryParams;
    const eqName = params['eqName'];
    const eqType = params['eqType'];

    // Check if query parameters are present
    if (eqName && eqType) {
      this.selectedEquipment = this.equipments.find(
        x => x.name.toLowerCase() === eqName.toLowerCase() && x.type.toLowerCase() === eqType.toLowerCase()
      );
    }

    await this.fetchStopEvents();
  }

  async getEquipments() {
    const query$ = this.apiService.GetEquipments("");
    this.equipments = await this.apiResolver.Process(query$);
    this.selectedEquipment = this.equipments[0];
  }
  async fetchStopEvents() {
    // Save current time frame to sessionStorage on search
     localStorage.setItem('events_startTime', this.query.startTime);
     localStorage.setItem('events_endTime', this.query.endTime);

    if (this.selectedEquipment != undefined) {
      this.query.equipmentName = this.selectedEquipment.name;
      this.query.equipmentType = this.selectedEquipment.type;
      const query$ = this.apiService.FindEvents(this.query);
      const data = await this.apiResolver.Process(query$);
      this.stopEvents = data;

      //reverse data array to paginate in correct order from newest to oldest
      this.allStopEvents = data.reverse();
      this.eventsCount = data.length;
      this.totalItems = this.eventsCount;

      // Réinitialiser la page et la pagination
      this.currentPage = 1;
      this.showPagination = false;
      this.updatePagedOrders();
      setTimeout(() => {
        this.showPagination = true;
      }, 0);
    } else {

    }

  }

  onDelete(id: string) {
    this.modalsrv.open('deleteModal');
    this.EventToDeleteId = id;
  }
  async deleteStopEvent() {
    const eventid = this.EventToDeleteId;
    this.clearEventToDeleteId();
    this.modalsrv.close('deleteModal');
    if (eventid != "") {
      const delquery$ = this.apiService.DeleteEvent(eventid);
      const data = await this.apiResolver.Process(delquery$);
    }
  }

  clearEventToDeleteId() {
    this.EventToDeleteId = "";
  }
  onEdit(arg0: StopEvent): void {
    //console.log(arg0);
    this.databus.emit<StopEvent>(arg0, arg0.id);
    this.databus.emit<Equipment>(this.selectedEquipment, "equipment");
    this.router.navigateByUrl(`events/edit/${arg0['id']}`);
  }



  // Pagination
  onPageChange(pageNumber: number): void {
    this.currentPage = pageNumber;
    this.updatePagedOrders();
  }

  getEndIndex() {
    return Math.min(this.startIndex + this.itemsPerPage, this.totalItems)
  }

  updatePagedOrders(): void {
    this.startIndex = (this.currentPage - 1) * this.itemsPerPage;
    this.endIndex = this.startIndex + this.itemsPerPage;
    this.stopEvents = this.allStopEvents.slice(this.startIndex, this.endIndex);
  }

  @ViewChild('startInput', { static: true }) startInput!: ElementRef<HTMLInputElement>;
  @ViewChild('endInput', { static: true }) endInput!: ElementRef<HTMLInputElement>;

  columns = [
    { nameKey: 'EVENTS.TABLE.START_TIME', prop: 'startTime' },
    { nameKey: 'EVENTS.TABLE.END_TIME', prop: 'endTime' },
    { nameKey: 'EVENTS.TABLE.DURATION', prop: 'duration' },
    { nameKey: 'EVENTS.TABLE.EQUIPMENT', prop: 'equipment' },
    { nameKey: 'EVENTS.TABLE.ACKNOWLEDGED', prop: 'isAcknowledged' },
    { nameKey: 'EVENTS.TABLE.TYPE', prop: 'type' },
    { nameKey: 'EVENTS.TABLE.CAUSE', prop: 'cause' },
    { nameKey: 'EVENTS.TABLE.ACTIONS', prop: 'actions' }
  ]

  // flatpickrOptions: Options = {
  //   enableTime: true,
  //   dateFormat: 'Y-m-d H:i',
  //   // Enable year selection
  //   allowInput: true,
  //   // Allow year navigation through arrows
  //   nextArrow: '›',
  //   prevArrow: '‹',
  //   // Show the month/year dropdown selectors
  //   showMonths: 1,
  //   // Allow the user to select multiple years by adding more numbers
  //   minDate: null,
  //   maxDate: null,
  //   // Enable month and year dropdowns
  //   monthSelectorType: 'dropdown'
  // };

  openCalendar(field: 'startTime' | 'endTime') {
    const inputRef = field === 'startTime' ? this.startInput : this.endInput;
    const previousValue = this.query[field];

    const fpInstance = flatpickr(inputRef.nativeElement, {
      enableTime: false, // Désactiver la sélection de l'heure
      dateFormat: 'Y-m-d', // Format sans heure ni minute
      allowInput: true,
      defaultDate: previousValue.match(/^[\*|\-]/) ? null : previousValue,

      onClose: (selectedDates, dateStr, instance) => {
        if (selectedDates.length) {
          const date = selectedDates[0];
          const year = date.getFullYear();
          const month = String(date.getMonth() + 1).padStart(2, '0');
          const day = String(date.getDate()).padStart(2, '0');
          const formatted = `${year}-${month}-${day}`;

          this.query[field] = formatted;
        } else {
          this.query[field] = previousValue;
          inputRef.nativeElement.value = previousValue;
        }

        instance.destroy();
      }
    });

    fpInstance.open();
  }

  onInputChange(event: any, field: 'startTime' | 'endTime') {
    const value = event.target.value;
    this.query[field] = value;
  }

  onBlurStartInput() {
    if (!this.query.startTime || this.query.startTime.trim() === '') {
      this.query.startTime = '*-2y';
    }
  }

  onBlurEndInput() {
    if (!this.query.endTime || this.query.endTime.trim() === '') {
      this.query.endTime = '*';
    }
  }

  formatDuration(duration: string): string {
    if (!duration) return '';
    // Remplacer la virgule par un point si besoin
    const normalized = duration.replace(',', '.');
    const floatVal = parseFloat(normalized);
    if (isNaN(floatVal)) return duration;
    const hours = Math.floor(floatVal);
    const minutes = Math.round((floatVal - hours) * 60);
    if (hours === 0 && minutes > 0) {
      return `${minutes} min`;
    } else if (hours > 0 && minutes > 0) {
      return `${hours} h ${minutes} min`;
    } else if (hours > 0) {
      return `${hours} h`;
    } else {
      return '0 min';
    }
  }
}