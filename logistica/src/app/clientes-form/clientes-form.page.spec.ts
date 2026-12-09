import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ClientesFormPage } from './clientes-form.page';

describe('ClientesFormPage', () => {
  let component: ClientesFormPage;
  let fixture: ComponentFixture<ClientesFormPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ClientesFormPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
