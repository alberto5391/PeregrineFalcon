import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SucursalesFormPage } from './sucursales-form.page';

describe('SucursalesFormPage', () => {
  let component: SucursalesFormPage;
  let fixture: ComponentFixture<SucursalesFormPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(SucursalesFormPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
