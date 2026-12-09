import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FlotasViewPage } from './flotas-view.page';

describe('FlotasViewPage', () => {
  let component: FlotasViewPage;
  let fixture: ComponentFixture<FlotasViewPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(FlotasViewPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
