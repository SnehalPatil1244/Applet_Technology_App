import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SeriveComponent } from './serive.component';

describe('SeriveComponent', () => {
  let component: SeriveComponent;
  let fixture: ComponentFixture<SeriveComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SeriveComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SeriveComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
