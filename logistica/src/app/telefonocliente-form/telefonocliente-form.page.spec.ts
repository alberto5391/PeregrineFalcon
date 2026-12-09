import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TelefonoclienteFormPage } from './telefonocliente-form.page';

describe('TelefonoclienteFormPage', () => {
  let component: TelefonoclienteFormPage;
  let fixture: ComponentFixture<TelefonoclienteFormPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(TelefonoclienteFormPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
