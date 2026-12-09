import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EnvioEditPage } from './envio-edit.page';

describe('EnvioEditPage', () => {
  let component: EnvioEditPage;
  let fixture: ComponentFixture<EnvioEditPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(EnvioEditPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
