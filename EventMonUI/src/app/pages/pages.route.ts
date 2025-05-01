import { Route } from "@angular/router";
import { IndexComponent } from "./dashboard/index/index.component";
import { ListEventsComponent } from "./events/list-events/list-events.component";
import { AddEventComponent } from "./events/add-event/add-event.component";
import { AddDataComponent } from "./manualdata/add-data/add-data.component";
import { AddLabdataComponent } from "./lab-data/add-labdata/add-labdata.component";
import { EditEventComponent } from "./events/edit-event/edit-event.component";
import { HomeComponent } from "./home/home.component";
import { ChartDashboardComponent } from "./chart-dashboard/chart-dashboard.component";
import { labdataGuard, manualentryGuard, stopeventGuard } from "../core/guards/authorization.guard";

export const PAGE_ROUTES: Route[] = [
    { path: '', component: HomeComponent },    
    { path: 'events', component: ListEventsComponent, canActivate: [stopeventGuard]}, 
    { path: 'events/:site', component: ListEventsComponent, canActivate: [stopeventGuard]},  
    { path: 'dashboard', component: ChartDashboardComponent },
    { path: 'events/add', component: AddEventComponent, canActivate: [stopeventGuard]}, 
    { path: 'events/edit/:id', component:  EditEventComponent, canActivate: [stopeventGuard]}, 
    { path: 'manualdata/add', component: AddDataComponent, canActivate: [manualentryGuard]}, 
    { path: 'labdata/add', component: AddLabdataComponent, canActivate: [labdataGuard]}, 
];