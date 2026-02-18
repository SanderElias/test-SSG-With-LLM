import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Sub1 } from './sub1';

describe('Sub1', () => {
  let component: Sub1;
  let fixture: ComponentFixture<Sub1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Sub1]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Sub1);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
