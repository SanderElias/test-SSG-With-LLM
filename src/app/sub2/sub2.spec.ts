import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Sub2 } from './sub2';

describe('Sub2', () => {
  let component: Sub2;
  let fixture: ComponentFixture<Sub2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Sub2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Sub2);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
