import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EnviosListPage } from './envios-list.page';

describe('EnviosListPage', () => {
  let component: EnviosListPage;
  let fixture: ComponentFixture<EnviosListPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(EnviosListPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
