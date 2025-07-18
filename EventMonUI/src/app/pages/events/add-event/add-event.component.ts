import { Component } from '@angular/core';
import { PageTitleComponent } from '../../../shared/page-title/page-title.component';
import { FlatpickrModule } from '../../../Component/flatpickr/flatpickr.module';
import { EnumDetails, Equipment, StopCause, StopEvent, StopType } from '../../../store/Events/events.model';
import { EventsService } from '../../../core/services/eventmonapi/events.service';
import { FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { ResponseResolver } from '../../../core/services/api.service';
import { Router } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-add-event',
  standalone: true,
  imports: [PageTitleComponent, FlatpickrModule, FormsModule, NgSelectModule, TranslateModule],
  templateUrl: './add-event.component.html',
  styleUrl: './add-event.component.scss'
})
export class AddEventComponent {
  newStopEvent: StopEvent = new StopEvent();

  equipments: Equipment[] = []
  eventCategories: EnumDetails[] = []
  eventTypes: StopType[] = []
  eventCauses: StopCause[] = []

  selectedEquipment: Equipment | undefined;
  selectedEventCategory: EnumDetails | undefined;
  selectedEventType: StopType | undefined;
  selectedStopCause: StopCause | undefined;

  constructor(private apiService: EventsService, 
              private apiResolver: ResponseResolver,
              private router: Router,
              private translate: TranslateService) { }

  ngOnInit(): void {
    this.getEquipments();
  }

  async getEquipments() {    
    const query$ = this.apiService.GetEquipments("");
    this.equipments = await this.apiResolver.Process(query$);    
  }

  async createStopEvent() {
    const query$ = this.apiService.CreateEvent(this.newStopEvent);
    const result = await this.apiResolver.Process(query$); 
    this.router.navigate(['/events']);
  }

  

  onEventCausechange() {
    this.newStopEvent.cause = this.selectedStopCause?.name;
  }

  async onEventTypeChange($event: Event) {
    this.newStopEvent.type = this.selectedEventType?.name;
    const query$ = this.apiService.GetEventCauses(this.selectedEventType?.name ?? "", this.selectedEquipment?.type ?? "");
    this.eventCauses = await this.apiResolver.Process(query$); 
  }

  async onEventCategoryChange($event: Event) {
    this.newStopEvent.category = this.selectedEventCategory?.name;
    const query$ = this.apiService.GetEventTypes(this.selectedEventCategory?.name ?? "", this.selectedEquipment?.type ?? "");
    this.eventTypes = await this.apiResolver.Process(query$); 
  }

  async onEquipmentChange($event: any) {
    this.newStopEvent.equipment = this.selectedEquipment?.name;
    this.newStopEvent.template = `Arret ${this.selectedEquipment?.type}`;
    const query$ = this.apiService.GetEventCategories(this.selectedEquipment?.type ?? "");
    this.eventCategories = await this.apiResolver.Process(query$); 
  }
}
