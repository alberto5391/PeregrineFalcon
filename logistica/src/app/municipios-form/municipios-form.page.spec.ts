import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MunicipiosFormPage } from './municipios-form.page';

describe('MunicipiosFormPage', () => {
  let component: MunicipiosFormPage;
  let fixture: ComponentFixture<MunicipiosFormPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MunicipiosFormPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
