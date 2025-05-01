export class DataPoint {
    key: string;
    value: number;
  
    constructor(key: string, value: number) {
      this.key = key;
      this.value = value;
    }
  }
  
  export class DataSeries {
    name: string;
    uom: string;
    description: string;
    values: DataPoint[];
  
    constructor(name: string, uom: string, description: string, values: DataPoint[]) {
      this.name = name;
      this.uom = uom;
      this.description = description;
      this.values = values;
    }
  }

  export interface TableRow {
    name: string;
    uom: string;
    description: string;
    [key: string]: any; // For dynamic keys from DataPoint
  }