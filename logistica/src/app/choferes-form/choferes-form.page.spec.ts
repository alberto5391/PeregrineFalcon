import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChoferesFormPage } from './choferes-form.page';

describe('ChoferesFormPage', () => {
  let component: ChoferesFormPage;
  let fixture: ComponentFixture<ChoferesFormPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ChoferesFormPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
