import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LabdataGridComponent } from './labdata-grid.component';

describe('LabdataGridComponent', () => {
  let component: LabdataGridComponent;
  let fixture: ComponentFixture<LabdataGridComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LabdataGridComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(LabdataGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
