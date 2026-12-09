import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SucursalesListPage } from './sucursales-list.page';

describe('SucursalesListPage', () => {
  let component: SucursalesListPage;
  let fixture: ComponentFixture<SucursalesListPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(SucursalesListPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
