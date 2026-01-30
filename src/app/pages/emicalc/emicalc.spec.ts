import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EMIcalc } from './emicalc';

describe('EMIcalc', () => {
  let component: EMIcalc;
  let fixture: ComponentFixture<EMIcalc>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EMIcalc]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EMIcalc);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
