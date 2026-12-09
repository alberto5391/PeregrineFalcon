import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TbinventarioalmacenFormPage } from './tbinventarioalmacen-form.page';

describe('TbinventarioalmacenFormPage', () => {
  let component: TbinventarioalmacenFormPage;
  let fixture: ComponentFixture<TbinventarioalmacenFormPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(TbinventarioalmacenFormPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
