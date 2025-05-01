import { Component, OnInit } from '@angular/core';
import { 
  AngularGridInstance, 
  Column, 
  GridOption, 
  Editors, 
  Formatters, 
  OnEventArgs 
} from 'angular-slickgrid';

import { of } from 'rxjs';
import { LabDataEntry } from '../../store/LabData/lab-data.model';

@Component({
  selector: 'app-labdata-grid',
  standalone: true,
  imports: [],
  templateUrl: './labdata-grid.component.html',
  styleUrl: './labdata-grid.component.scss'
})
export class LabdataGridComponent implements OnInit {
  angularGrid: AngularGridInstance;
  columnDefinitions: Column[] = [];
  gridOptions: GridOption = {};
  dataset: any[] = [];
  
  // Original data
  labDataEntries: LabDataEntry[] = [];
  
  ngOnInit(): void {
    this.defineGrid();
    this.loadData();
  }
  
  // Grid setup
  defineGrid(): void {
    this.gridOptions = {
      enableCellNavigation: true,
      enableColumnReorder: true,
      autoEdit: true,
      autoResize: {
        container: 'demo-container',
        rightPadding: 10
      },
      editable: true
    };
  }
  
  // Load and prepare data
  loadData(): void {
    // Fetch your data here
    this.getLabData().subscribe(data => {
      this.labDataEntries = data;
      this.prepareGridData();
    });
  }
  
  prepareGridData(): void {
    // Extract unique attribute names from analyse property to create columns
    const attributeSet = new Set<string>();
    
    this.labDataEntries.forEach(entry => {
      if (entry.analyse) {
        entry.analyse.forEach(item => {
          attributeSet.add(item.attribute);
        });
      }
    });
    
    // Create column definitions
    this.columnDefinitions = [
      { id: 'id', name: 'ID', field: 'id', sortable: true, width: 70 }
    ];
    
    // Add dynamic columns based on attributes
    attributeSet.forEach(attribute => {
      this.columnDefinitions.push({
        id: attribute,
        name: attribute,
        field: attribute,
        sortable: true,
        editor: { model: Editors.text },
        onCellChange: (e: Event, args: OnEventArgs) => this.updateDataEntry(args)
      });
    });
    
    // Flatten data for grid display
    this.dataset = this.labDataEntries.map(labEntry => {
      const flatEntry: any = { id: labEntry.id };
      
      if (labEntry.analyse) {
        labEntry.analyse.forEach(item => {
          flatEntry[item.attribute] = item.value;
        });
      }
      
      return flatEntry;
    });
  }
  
  // Update original data structure when cell is edited
  updateDataEntry(args: OnEventArgs): void {
    const labEntry = this.labDataEntries.find(entry => entry.id === args.dataContext.id);
    if (!labEntry || !labEntry.analyse) return;
    
    const attribute = args.columnDef.field;
    const existingEntry = labEntry.analyse.find(item => item.attribute === attribute);
    
    if (existingEntry) {
      existingEntry.value = args.dataContext[attribute];
      existingEntry.timeStamp = new Date().toISOString();
    } else {

      // const newItem1 = LabDataEntry.From(dataset.length+1, this.selectedShape, this.dataEntry);
      // // Create new entry if it doesn't exist
      // labEntry.analyse.push({
      //   attribute: attribute,
      //   value: args.dataContext[attribute],
      //   type: 'string', // Determine appropriate type
      //   timeStamp: new Date().toISOString(),
      //   id: crypto.randomUUID() // Generate a unique ID
      // });
    }
  }
  
  // Mock service method
  getLabData() {
    // Replace with actual API call
    return of([/* your data */]);
  }
}
