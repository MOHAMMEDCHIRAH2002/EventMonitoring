import { EnumDetails } from "../Events/events.model";


export class DataEntry {
  public attribute: string;
  public value: any; // Consider using a more specific type if possible
  public type: string;
  public timeStamp: string;
  public id: string;
  public uom: string;
  public enumKey: string;
  public isSet: boolean;
  public get formattedUom(): string {
    return this.uom ? `(${this.uom})` : '';
  }
  constructor(
    attribute: string,
    value: any, // Replace 'any' with a more specific type if known
    type: string,
    timeStamp: string,
    id: string,
    uom: string,
    enumKey: string,
    isSet: boolean
  ) {
    this.attribute = attribute;
    //debugger;
    this.value = value;
    this.type = type;
    this.timeStamp = timeStamp;
    this.id = id;
    this.uom = uom;
    this.enumKey = enumKey;
    this.isSet = isSet
  }

  public static From(dt: DataEntry) {
    return new DataEntry(dt.attribute, dt.value, dt.type, dt.timeStamp, dt.id, dt.uom, dt.enumKey, dt.isSet);
  }

  public static FromKeyValue(key: string, value: any) {
    return new DataEntry(key, value, "String", "*", "", "", "", false);
  }
  // public static Zero() : DataEntry
  // {
  //   //return new DataEntry
  // }
}



export class DataEntryValues {
  public id?: number;
  public name?: string;
  public timeStamp?: string;
  public query?: string;
  public values?: DataEntry[];
  public enumSets: { [key: string]: EnumDetails[] };


  constructor(
    data?: Partial<DataEntryValues>
  ) {
    if (data) {
      this.id = data.id;
      this.name = data.name;
      this.timeStamp = data.timeStamp;
      this.query = data.query;
      this.values = data.values?.map((x: DataEntry) => DataEntry.From(x));
      this.enumSets = data.enumSets;
    }
  }

  public static From(dt: any): DataEntryValues {
    return new DataEntryValues(dt);
  }
}

export class ManualDataShape {
  id: string = "";
  name: string = "";
  type: string = "";

  constructor() { }
}


