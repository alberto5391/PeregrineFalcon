import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IncidenciasViewPage } from './incidencias-view.page';

describe('IncidenciasViewPage', () => {
  let component: IncidenciasViewPage;
  let fixture: ComponentFixture<IncidenciasViewPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(IncidenciasViewPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
