import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IncidenciasFormPage } from './incidencias-form.page';

describe('IncidenciasFormPage', () => {
  let component: IncidenciasFormPage;
  let fixture: ComponentFixture<IncidenciasFormPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(IncidenciasFormPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
