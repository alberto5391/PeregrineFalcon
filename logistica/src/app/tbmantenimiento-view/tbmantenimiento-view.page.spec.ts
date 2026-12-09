import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TbmantenimientoViewPage } from './tbmantenimiento-view.page';

describe('TbmantenimientoViewPage', () => {
  let component: TbmantenimientoViewPage;
  let fixture: ComponentFixture<TbmantenimientoViewPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(TbmantenimientoViewPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
