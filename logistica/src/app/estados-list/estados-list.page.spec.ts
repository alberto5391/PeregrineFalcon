import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EstadosListPage } from './estados-list.page';

describe('EstadosListPage', () => {
  let component: EstadosListPage;
  let fixture: ComponentFixture<EstadosListPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(EstadosListPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
