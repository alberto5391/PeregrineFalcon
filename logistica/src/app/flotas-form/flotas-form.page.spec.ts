import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FlotasFormPage } from './flotas-form.page';

describe('FlotasFormPage', () => {
  let component: FlotasFormPage;
  let fixture: ComponentFixture<FlotasFormPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(FlotasFormPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
