import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PaquetesdetalleViewPage } from './paquetesdetalle-view.page';

describe('PaquetesdetalleViewPage', () => {
  let component: PaquetesdetalleViewPage;
  let fixture: ComponentFixture<PaquetesdetalleViewPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PaquetesdetalleViewPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
