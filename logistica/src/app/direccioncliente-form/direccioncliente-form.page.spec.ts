import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DireccionclienteFormPage } from './direccioncliente-form.page';

describe('DireccionclienteFormPage', () => {
  let component: DireccionclienteFormPage;
  let fixture: ComponentFixture<DireccionclienteFormPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(DireccionclienteFormPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
