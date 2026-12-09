import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TbmantenimientoFormPage } from './tbmantenimiento-form.page';

describe('TbmantenimientoFormPage', () => {
  let component: TbmantenimientoFormPage;
  let fixture: ComponentFixture<TbmantenimientoFormPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(TbmantenimientoFormPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
