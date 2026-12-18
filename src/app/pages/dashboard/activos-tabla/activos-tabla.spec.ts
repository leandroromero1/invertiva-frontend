import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivosTabla } from './activos-tabla';

describe('ActivosTabla', () => {
  let component: ActivosTabla;
  let fixture: ComponentFixture<ActivosTabla>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ActivosTabla]
    })
      .compileComponents();

    fixture = TestBed.createComponent(ActivosTabla);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
