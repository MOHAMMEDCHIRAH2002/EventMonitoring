import { DataEntry } from "../ManualData/manual-data.model";

export class EventFrame {
  id: string; 
  name: string;
  template: string;
  element: string;
  elementId: string;
  isAcknowledged: boolean;
  duration: string;
  startTime: string;
  endTime: string;

  constructor() {
    this.id = '';
    this.name = '';
    this.template = '';
    this.element = '';
    this.elementId = '';
    this.isAcknowledged = false;
    this.duration = '';
    this.startTime = new Date().toISOString().split('T')[0];
    this.endTime = '';
  }
}

export class LabDataEntry {
  id?: number;
  eventFrame?: EventFrame;
  analyse?: DataEntry[];
  criteria?: DataEntry[];
  private columnStatusMap: Map<string, ColumnStatus>;

  constructor(
    data?: Partial<LabDataEntry>
  ) {
    if (data) {
      this.eventFrame = data.eventFrame;
      this.analyse = data.analyse?.map((x:DataEntry) => DataEntry.From(x));
      this.criteria = data.criteria?.map((x:DataEntry) => DataEntry.From(x));
      this.id = data.id;    
    }


    const props = [
      //"id", 
      //"name",
      //"template",
      //"element",
      //"elementId",
      //"isAcknowledged",
      //"duration",
      "startTime"
    ];
    this.columnStatusMap = new Map<string, ColumnStatus>();
      
    props.forEach(prop => {
      if(prop.includes("Time")) {
        this.columnStatusMap.set(prop, ColumnStatus.DatTime);
      }
      else this.columnStatusMap.set(prop, ColumnStatus.Show);
    });
  }

 


  public isHidden(colname: string): boolean{
    return !this.columnStatusMap.has(colname);
  }
  
  public isDateTime(colname: string): boolean{
    const condition = this.columnStatusMap.has(colname) && this.columnStatusMap.get(colname) === ColumnStatus.DatTime;
    //console.log(colname, condition);
    return condition;
  }

  public static From(id: number, shape: LabDataShape, labdataent: LabDataEntry) : LabDataEntry {
    const ef_ = new EventFrame();
    ef_.name = shape.name;
    ef_.element = shape.name;
    ef_.elementId = shape.id;
    ef_.template = shape.eventFrameTemplate;    
    return new LabDataEntry({eventFrame: ef_, analyse: labdataent.analyse, id: id});
  }
}

export class LabDataShape {
  id: string; // typeScript uses 'string' type for gUIDs
  name: string;
  template: string;
  eventFrameTemplate: string;

  constructor() {
    this.id = '';
    this.name = '';
    this.template = '';
    this.eventFrameTemplate = '';
  }
}

export class LabDataQuery {
  //id: string; // typeScript uses 'string' type for gUIDs
  //name: string;
  template: string;
  startTime: string;
  endTime: string;
  element: string;
  criterias: string[]
  //eventFrameTemplate: string;

  constructor() {
    //this.id = '';
    //this.name = '';
    this.template = '';
    this.startTime = '*-2y';
    this.endTime = '*';
    this.element = '';
    this.criterias = [];
    //this.eventFrameTemplate = '';
  }
}

export class LabDataCriteriaTable {
  headers: string[];
  values: string[][];

  constructor(headersLength: number) {
    this.headers = new Array(headersLength);
    this.values = [];
  }
}

export enum ColumnStatus {
  Show,
  Hide,
  Remove,
  DatTime, 
}
