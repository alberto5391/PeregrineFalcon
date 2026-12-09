import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SucursalesViewPage } from './sucursales-view.page';

describe('SucursalesViewPage', () => {
  let component: SucursalesViewPage;
  let fixture: ComponentFixture<SucursalesViewPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(SucursalesViewPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
