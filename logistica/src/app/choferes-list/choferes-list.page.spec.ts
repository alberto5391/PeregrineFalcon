import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChoferesListPage } from './choferes-list.page';

describe('ChoferesListPage', () => {
  let component: ChoferesListPage;
  let fixture: ComponentFixture<ChoferesListPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ChoferesListPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
