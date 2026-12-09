import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ClientesViewPage } from './clientes-view.page';

describe('ClientesViewPage', () => {
  let component: ClientesViewPage;
  let fixture: ComponentFixture<ClientesViewPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ClientesViewPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
