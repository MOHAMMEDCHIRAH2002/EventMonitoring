import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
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

@Component({
  selector: 'app-list-events',
  standalone: true,
  imports: [CommonModule, PageTitleComponent, CountUpModule, NgxDatatableModule, MDModalModule, FlatpickrModule, LucideAngularModule, FormsModule, NGXPagination, NgSelectModule, TranslateModule],
  templateUrl: './list-events.component.html',
  styleUrl: './list-events.component.scss',
  providers: [{ provide: LUCIDE_ICONS, multi: true, useValue: new LucideIconProvider(icons) }]
})
export class ListEventsComponent implements OnInit {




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
    await this.getEquipments();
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
    if (this.selectedEquipment != undefined) {
      this.query.equipmentName = this.selectedEquipment.name;
      this.query.equipmentType = this.selectedEquipment.type;
      const query$ = this.apiService.FindEvents(this.query);
      const data = await this.apiResolver.Process(query$);
      this.stopEvents = data;
      this.allStopEvents = data;
      this.eventsCount = data.length;
      this.totalItems = this.eventsCount;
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

  flatpickrOptions: Options = {
    enableTime: true,
    dateFormat: 'Y-m-d H:i',
    // Enable year selection
    allowInput: true,
    // Allow year navigation through arrows
    nextArrow: '›',
    prevArrow: '‹',
    // Show the month/year dropdown selectors
    showMonths: 1,
    // Allow the user to select multiple years by adding more numbers
    minDate: null,
    maxDate: null,
    // Enable month and year dropdowns
    monthSelectorType: 'dropdown'
  };
}
