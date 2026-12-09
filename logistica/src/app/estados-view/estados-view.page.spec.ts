import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EstadosViewPage } from './estados-view.page';

describe('EstadosViewPage', () => {
  let component: EstadosViewPage;
  let fixture: ComponentFixture<EstadosViewPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(EstadosViewPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
