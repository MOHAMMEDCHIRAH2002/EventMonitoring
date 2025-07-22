import { Component } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { DataEntry, DataEntryValues, ManualDataShape } from '../../../store/ManualData/manual-data.model';
import { ManualDataService } from '../../../core/services/eventmonapi/manual-data.service';
import { FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { FlatpickrModule } from '../../../Component/flatpickr/flatpickr.module';
import { LucideAngularModule } from 'lucide-angular';
import { PageTitleComponent } from '../../../shared/page-title/page-title.component';
import { LabDataService } from '../../../core/services/eventmonapi/lab-data.service';
import { LabDataCriteriaTable, LabDataEntry, LabDataQuery, LabDataShape } from '../../../store/LabData/lab-data.model';
import { AngularGridInstance, AngularSlickgridModule, Column, GridOption, GridService, SlickDataView, SlickGrid, FileType } from 'angular-slickgrid';

import { ExcelExportService } from '@slickgrid-universal/excel-export';

import { SlickGridService } from '../../../core/helpers/slickgrid.helper';
import { ResponseResolver } from '../../../core/services/api.service';
import { TranslateModule } from '@ngx-translate/core';
@Component({
  selector: 'app-add-labdata',
  standalone: true,
  imports: [PageTitleComponent, FormsModule, NgSelectModule, FlatpickrModule, LucideAngularModule, AngularSlickgridModule,TranslateModule],
  templateUrl: './add-labdata.component.html',
  styleUrl: './add-labdata.component.scss'
})
export class AddLabdataComponent {

  dataEntry: LabDataEntry = new LabDataEntry();
  dataEntries: LabDataEntry[] = [];
  dataShapes: LabDataShape[] = [];
  selectedShape: LabDataShape = new LabDataShape();
  analyseCriteria: Map<string, DataEntry> = new Map();


  angularGrid!: AngularGridInstance;
  grid!: SlickGrid;
  gridService!: GridService;
  dataView!: SlickDataView;
  
  columnDefinitions: Column[] = [];
  gridOptions: GridOption = {
    autoFitColumnsOnFirstLoad: true,
  enableAutoSizeColumns: true,
  enableAutoResize: true,
  autoResize: {
    container: '#demo-container',
    calculateAvailableSizeBy: 'container' // or 'window'
  },
  // Set explicit height to ensure the grid doesn't grow beyond parent
  explicitInitialization: true
  };
  dataset: any[] = [];
  loadGrid: boolean = false;


  labDataCriteriaTable: LabDataCriteriaTable | null = null;
  headers: string[] = [];
  values: string[][] = [];
  dropdownOptions: string[][] = []; // Array of options for each dropdown
  selectedValues: string[] = []; 
  excelSrv: ExcelExportService = new ExcelExportService();
  
  constructor(private apiService: LabDataService, private apiResolver: ResponseResolver, private mygridService: SlickGridService
  //  , private excelSrv: ExcelExportService 
  ) { }
  ngOnInit(): void {
    this.getDataShapes();

    this.apiService.getDataTableCriteria("Atelier = 'Broyage Cru'").subscribe(
      (data) => {
        this.labDataCriteriaTable = data.value;
        this.initializeDropdowns();
      },
      (      error: any) => {
        console.error('Error fetching lab data:', error);
      }
    );
  }

  angularGridReady(event: any) {
    ////console.log(angularGrid);
    const angularGrid = event.detail;
    this.angularGrid = angularGrid;
    this.dataView = angularGrid.dataView;
    this.grid = angularGrid.slickGrid as SlickGrid;
    this.gridService = angularGrid.gridService;

 

    
  
    // if you want to change background color of Duration over 50 right after page load,
    // you would put the code here, also make sure to re-render the grid for the styling to be applied right away
    /*
    this.dataView.getItemMetadata = this.updateItemMetadataForDurationOver50(this.dataView.getItemMetadata);
    this.grid.invalidate();
    this.grid.render();
    */
  }

  addNewItem(insertPosition?: 'top' | 'bottom') {
    const dataset = this.angularGrid.dataView.getItems();
    let highestId = 0;
    const newItem1 = LabDataEntry.From(dataset.length+1, this.selectedShape, this.dataEntry);
    //console.log("newitem ",newItem1);
    //const newItem2 = this.createNewItem(2);
    
    // single insert
    this.angularGrid.gridService.addItem(newItem1, { position: insertPosition, highlightRow: true });
    //console.log(this.dataset);
    // OR multiple inserts
    // this.angularGrid.gridService.addItems([newItem1, newItem2], { position: insertPosition });
  }

  async getDataShapes() {

    const query$ = this.apiService.getDataShapes("Category:'LabData'");
    const data = await this.apiResolver.Process(query$);  
    this.dataShapes = data;
    this.selectedShape = this.dataShapes[0];

    
  }


  async getSavedEntries() {
    const dataQuery = new LabDataQuery();
    dataQuery.element = this.selectedShape.name;
    dataQuery.template = this.selectedShape.eventFrameTemplate;
    const query$ = this.apiService.getEntries(dataQuery);
    const data = await this.apiResolver.Process(query$);  
    this.dataset = data;
  }


  async saveEntries() {
    //console.log(this.dataset);
    //const items = this.angularGrid.dataView.getItems() as LabDataEntry[];
    const query$ = this.apiService.saveEntries(this.dataset);
    const data = await this.apiResolver.Process(query$);     
    await this.getSavedEntries();

  }


  async onDataShapeChange($event: any) {
    
      
 
    // this.selectedShape.equipment = this.selectedEquipment?.name;
    // this.newStopEvent.template = `$Arret ${this.selectedEquipment?.type}`;

    //let query = `Element:{Name:'${this.selectedShape.name}'}`;
    this.setSelectedShape($event);
    ////console.log(this.selectedShape);
    let query = this.selectedShape.eventFrameTemplate;
    const entriesQuery$ = this.apiService.getEntry(query);
    const data = await this.apiResolver.Process(entriesQuery$);     
    this.dataEntry = data;
    this.columnDefinitions = this.mygridService.getColumnsDefinition<LabDataEntry>(this.dataEntry, (x)=>{});
    this.gridOptions = this.mygridService.getGridOptions([this.excelSrv]);
    
    await this.getSavedEntries();

    this.loadGrid = true;
  }

  exportToExcel(filename:string) {
    debugger;
    this.excelSrv.exportToExcel({ filename: filename, format: FileType.xlsx });
  }

  initializeDropdowns(): void {
    if (this.labDataCriteriaTable) {
      // Set headers (column names)
      this.headers = this.labDataCriteriaTable.headers;
      
      // Set values (row data)
      this.values = this.labDataCriteriaTable.values;

      // Initialize options for each dropdown and the selected values array
      this.dropdownOptions = [];
      this.selectedValues = new Array(this.headers.length).fill(null);

      // Populate the first dropdown with unique values from the first column
      this.dropdownOptions[0] = [...new Set(this.values.map(row => row[0]))];
    }
  }

  async onDropdownChange(level: number, header: string, selectedValue: string) {
    this.loadGrid = false;
    this.dataset = [];
    // Set the selected value for this level
    this.selectedValues[level] = selectedValue;
    this.analyseCriteria.set(header, DataEntry.FromKeyValue(header, selectedValue));
    // Clear subsequent dropdown selections and options
    for (let i = level + 1; i < this.headers.length-1; i++) {
      this.selectedValues[i] = null;
      this.dropdownOptions[i] = [];
    }

    // Populate the next dropdown based on the current selection (if it exists)
    if (level + 1 < this.headers.length-1) {
      this.dropdownOptions[level + 1] = [...new Set(this.values
        .filter(row => this.matchesSelectedValues(row, level))
        .map(row => row[level + 1]))];
    }

    if(level === this.headers.length-2){
      this.selectedValues[level+1] =  this.values
      .filter(row => this.matchesSelectedValues(row, level))
      .map(row => row[level + 1])[0];

      await this.onDataShapeChange(this.selectedValues[level+1]);
    }
  }

  private setSelectedShape(name: string) :void{
    
    const match = this.dataShapes.find(x => x.name.toLowerCase() === name.toLowerCase());
    if (match) {
        this.selectedShape = match;
    } else {
        // Handle the case where no match is found
        // Perhaps set to null, or throw an error, or keep the previous value
        //console.log(this.dataShapes);
    }
  }
  // Check if a row matches the selected values up to the current level
  private matchesSelectedValues(row: string[], level: number): boolean {
    for (let i = 0; i <= level; i++) {
      if (this.selectedValues[i] && row[i] !== this.selectedValues[i]) {
        return false;
      }
    }
    return true;
  }
}
