import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddLabdataComponent } from './add-labdata.component';

describe('AddLabdataComponent', () => {
  let component: AddLabdataComponent;
  let fixture: ComponentFixture<AddLabdataComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddLabdataComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddLabdataComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
