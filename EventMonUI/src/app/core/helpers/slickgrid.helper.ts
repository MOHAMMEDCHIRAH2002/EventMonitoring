import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LabDataEntry } from '../../store/LabData/lab-data.model';
import { DataEntry } from '../../store/ManualData/manual-data.model';
import { Column, Editors, FieldType, Formatters, GridOption, OnEventArgs } from 'angular-slickgrid';

@Injectable({ providedIn: 'root' })

export class SlickGridService {


    constructor() { }

    /***
     * Get 
     */
    private generateColumnsForLabDatEntry(entry: LabDataEntry, updateDataEntry: (a: any) => void): any[] {

        const columns: Column[] = [];
        for (const property in entry) {
            if (property in entry && !entry.isHidden(property)) {
                columns.push({
                    id: property,
                    name: property.charAt(0).toUpperCase() + property.slice(1),
                    field: property,
                    onCellChange: (e: Event, args: OnEventArgs) => updateDataEntry(args)
                    // You can add more column options here based on your requirements
                });
            }
        }
        // Columns for ClassA properties
        for (const property in entry.eventFrame) {
            if (entry.eventFrame.hasOwnProperty(property) && !entry.isHidden(property)) {
                columns.push({
                    id: property,
                    name: property.charAt(0).toUpperCase() + property.slice(1),
                    field: `eventFrame.${property}`,
                    formatter:Formatters.multiple,
                    type: entry.isDateTime(property) ? FieldType.dateTimeIsoAM_PM:FieldType.text,
                    editor: entry.isDateTime(property) ? { model: Editors.date, editorOptions: {enableTime:true, dateFormat:"Z", time_24hr: true}} :{ model: Editors.text },
                    params: {
                        formatters:
                        entry.isDateTime(property)?[Formatters.complexObject,Formatters.dateTimeIso]:
                        [Formatters.complexObject],                        
                    },
                    minWidth:120,
                    onCellChange: (e: Event, args: OnEventArgs) => updateDataEntry(args)

                });
            }
        }

        // Columns for ClassB objects in the values array
        entry.analyse?.forEach((attr: DataEntry, index) => {
            columns.push({
                id: `value_${index}_${attr.attribute}`,
                name: attr.attribute.charAt(0).toUpperCase() + attr.attribute.slice(1),
                field: `analyse.${index}.value`,
                formatter:Formatters.complexObject,
                editor: { model: Editors.text },
                onCellChange: (e: Event, args: OnEventArgs) => updateDataEntry(args)
            });
        });

        return columns;
    }

    private generateColumnsFromClass<T extends object>(sampleInstance: T): any[] {
        const columns: Column[] = [];

        for (const property in sampleInstance) {
            if (property in sampleInstance) {
                columns.push({
                    id: property,
                    name: property.charAt(0).toUpperCase() + property.slice(1),
                    field: property,
                    //onCellChange: (e: Event, args: OnEventArgs) => this.updateDataEntry(args)
                    // You can add more column options here based on your requirements
                });
            }
        }

        return columns;
    }

    public getColumnsDefinition<T extends object>(items: T, updateData: (a: string) => void): Column[] {
        return this.generateColumnsForLabDatEntry(items as LabDataEntry, updateData);
        // if (items instanceof LabDataEntry) {
        //     return  this.generateColumnsForLabDatEntry(items);
        // }
        // else {
        //     return  this.generateColumnsFromClass<T>(items);
        // }

    }

    public getGridOptions(resources: any[]): GridOption {

        return {
            forceFitColumns: true,
            autoResize: {
                container: '#demo-container', // container DOM selector                
            },
            autoEdit: true,
            editable: true,
            enableCellNavigation: true,
            enableRowBasedEdit: true,
            enableAutoResize: true,
            enableSorting: false,
            autoFitColumnsOnFirstLoad: false,
            enableAutoSizeColumns: false,
            enableExcelExport: true,
            externalResources: resources,
            // then enable resize by content with these 2 flags
            autosizeColumnsByCellContentOnFirstLoad: true,
            enableAutoResizeColumnsByCellContent: true,
            resizeByContentOptions: {
                formatterPaddingWidthInPx: 8, // optional editor formatter padding for resize calculation
            },
            
        }
    }

}