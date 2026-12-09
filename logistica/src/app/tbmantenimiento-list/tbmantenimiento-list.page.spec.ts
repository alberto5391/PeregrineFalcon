import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TbmantenimientoListPage } from './tbmantenimiento-list.page';

describe('TbmantenimientoListPage', () => {
  let component: TbmantenimientoListPage;
  let fixture: ComponentFixture<TbmantenimientoListPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(TbmantenimientoListPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
