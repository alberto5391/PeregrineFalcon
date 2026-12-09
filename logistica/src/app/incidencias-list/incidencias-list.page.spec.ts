import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IncidenciasListPage } from './incidencias-list.page';

describe('IncidenciasListPage', () => {
  let component: IncidenciasListPage;
  let fixture: ComponentFixture<IncidenciasListPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(IncidenciasListPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
