import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EnvioDetallePage } from './envio-detalle.page';

describe('EnvioDetallePage', () => {
  let component: EnvioDetallePage;
  let fixture: ComponentFixture<EnvioDetallePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(EnvioDetallePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
