import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PaquetesdetalleListPage } from './paquetesdetalle-list.page';

describe('PaquetesdetalleListPage', () => {
  let component: PaquetesdetalleListPage;
  let fixture: ComponentFixture<PaquetesdetalleListPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PaquetesdetalleListPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
