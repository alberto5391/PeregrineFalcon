import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EnvioFormPage } from './envio-form.page';

describe('EnvioFormPage', () => {
  let component: EnvioFormPage;
  let fixture: ComponentFixture<EnvioFormPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(EnvioFormPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
