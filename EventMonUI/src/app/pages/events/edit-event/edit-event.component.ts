import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { EventsService } from '../../../core/services/eventmonapi/events.service';
import { ResponseResolver } from '../../../core/services/api.service';
import { EnumDetails, Equipment, StopCause, StopEvent, StopType } from '../../../store/Events/events.model';
import { PageTitleComponent } from '../../../shared/page-title/page-title.component';
import { FlatpickrModule } from '../../../Component/flatpickr/flatpickr.module';
import { FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { DataBusService } from '../../../core/services/data-bus.service';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-edit-event',
  templateUrl: './edit-event.component.html',
  standalone: true,
  imports: [PageTitleComponent, FlatpickrModule, FormsModule, NgSelectModule,CommonModule, TranslateModule],
  styleUrls: ['./edit-event.component.scss']
})
export class EditEventComponent implements OnInit {
  newStopEvent: StopEvent = new StopEvent();
  equipments: Equipment[] = [];
  eventTypes: StopType[] = [];
  eventCategories: EnumDetails[] = [];
  eventCauses: StopCause[] = [];
  selectedEquipment: Equipment | undefined;
  selectedEventCategory: EnumDetails | undefined;
  selectedEventType: StopType | undefined;
  selectedStopCause: StopCause | undefined;
  eventId!: string;
  formattedStartTime: string;
  formattedEndTime: string;

  equipmentType: string;

  ARRET_PROGRAMME: string = "Arrêt Programé";

  constructor(
    private apiService: EventsService,
    private databus: DataBusService,
    private apiResolver: ResponseResolver,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  async ngOnInit() {
    this.eventId = this.route.snapshot.params['id'];
    //console.log(this.eventId);
    //console.log(this.route.snapshot.params['id']);
    //this.getEquipments();
    
      const query$ = this.apiService.GetEvent(this.eventId);
      const data = await this.apiResolver.Process(query$); 
      //console.log(data);
    this.loadEventDetails(data);
  }

  async loadEventDetails(event: StopEvent) {
    
      this.newStopEvent = event;

      this.formattedStartTime = this.formatDate(this.newStopEvent.startTime.toString());
      this.formattedEndTime = this.formatDate(this.newStopEvent.endTime.toString());
      this.equipmentType = this.newStopEvent.template.replace("Arret ","");
      this.selectedEquipment = {id:"", name:this.newStopEvent.equipment, type: this.equipmentType};
      //if (this.selectedEquipment) {
        await this.loadEventCatgories(this.equipmentType);
        this.selectedEventCategory = this.eventCategories.find(et => et.name === this.newStopEvent.category);
        if(this.selectedEventCategory){
          await this.loadEventTypes(this.selectedEventCategory.name, this.equipmentType);
          this.selectedEventType = this.eventTypes.find(et => et.name === this.newStopEvent.type);
          if (this.selectedEventType) {
            await this.loadEventCauses(this.selectedEventType.name, this.equipmentType);
            this.selectedStopCause = this.eventCauses.find(ec => ec.name === this.newStopEvent.cause);
          }
        }
        
      //}
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleString('fr-FR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  }

  async loadEventCatgories(equipmentType: string) {
    const query$ = this.apiService.GetEventCategories(equipmentType);
    this.eventCategories = await this.apiResolver.Process(query$);
  }

  async onEventCategoryChange($event: any) {
    if (this.selectedEventCategory) {      
      this.newStopEvent.category = this.selectedEventCategory.name;
      await this.loadEventTypes(this.selectedEventCategory.name, this.selectedEquipment?.type ?? "");
    }
  }

  async loadEventTypes(eventCategory: string, equipmentType: string) {
    const query$ = this.apiService.GetEventTypes(eventCategory, equipmentType);
    this.eventTypes = await this.apiResolver.Process(query$);
  }

  async onEventTypeChange($event: any) {
    if (this.selectedEventType) {
      this.newStopEvent.type = this.selectedEventType.name;
      
      await this.loadEventCauses(this.selectedEventType.name, this.selectedEquipment?.type ?? "");
    }
  }

  async loadEventCauses(eventType: string, equipmentType: string) {
   
      const query$ = this.apiService.GetEventCauses(eventType, equipmentType);
      this.eventCauses = await this.apiResolver.Process(query$);
    
  }

  onEventCauseChange() {
    if (this.selectedEventType && this.selectedStopCause) {
      this.newStopEvent.cause = `${this.selectedStopCause.name}`;
    }
  }

  async saveEvent() {
    const query$ = this.apiService.UpdateEvent(this.newStopEvent);
    //console.log('edit',this.newStopEvent)
    await this.apiResolver.Process(query$);
    this.loadEventsReport();
   
  }

  loadEventsReport() {
    const queryParams = { eqName: this.selectedEquipment.name, eqType: this.selectedEquipment.type };
    this.router.navigate(['/events'], { queryParams: queryParams });
  }
  
}
