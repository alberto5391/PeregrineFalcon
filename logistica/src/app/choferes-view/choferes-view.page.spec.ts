import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChoferesViewPage } from './choferes-view.page';

describe('ChoferesViewPage', () => {
  let component: ChoferesViewPage;
  let fixture: ComponentFixture<ChoferesViewPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ChoferesViewPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
