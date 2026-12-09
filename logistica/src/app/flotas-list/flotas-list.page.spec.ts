import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FlotasListPage } from './flotas-list.page';

describe('FlotasListPage', () => {
  let component: FlotasListPage;
  let fixture: ComponentFixture<FlotasListPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(FlotasListPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
