import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EstadosFormPage } from './estados-form.page';

describe('EstadosFormPage', () => {
  let component: EstadosFormPage;
  let fixture: ComponentFixture<EstadosFormPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(EstadosFormPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
