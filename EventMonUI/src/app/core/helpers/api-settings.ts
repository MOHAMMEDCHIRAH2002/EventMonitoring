export class ApiSettings {
    entries				: any;
    labdataentries				: any;
    labdataentry				: any;
    labdatacriterias				: any;
    causes				: any;
    types				: any;
    categories				: any;
    shapes				: any;
    labdatashapes				: any;
    equipments			: any;
    piwebapiurl			: string;
    afserver			: string;
    afdbname			: string;
    afdbwebid			: string;
    afdbendpoint		: string;
    events				: string;
    analytics				: string;
    analyticsavailability				: string;
    analyticspareto: string;

    constructor(){
        this.piwebapiurl			= "http://localhost:8080/evtapi";
        // this.piwebapiurl			= "https://localhost/evtapi";
      // this.piwebapiurl			= "/";
      // this.piwebapiurl			= "https://appcimat.bizopsdev.com/";
      this.afserver				= "";
      this.afdbname				= "";
      this.afdbendpoint			= "assetdatabases";
      this.events				= "api/events";
      this.equipments			= "api/equipments";
      this.causes				= "api/causes";
      this.types				= "api/types";
      this.categories				= "api/categories";
      this.shapes				= "api/shapes";
      this.entries				= "api/entries";
      this.labdataentry				= "api/labdata/entry";
      this.labdataentries				= "api/labdata/entries";
      this.labdatashapes				= "api/labdata/shapes";
      this.labdatacriterias				= "api/labdata/criterias";
      this.analytics				= "api/analytics";
      this.analyticsavailability				= "api/analytics/availability";
      this.analyticspareto				= "api/analytics/pareto";
      this.afdbwebid			=""
    }
}
