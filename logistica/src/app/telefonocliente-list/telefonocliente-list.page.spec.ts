import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TelefonoclienteListPage } from './telefonocliente-list.page';

describe('TelefonoclienteListPage', () => {
  let component: TelefonoclienteListPage;
  let fixture: ComponentFixture<TelefonoclienteListPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(TelefonoclienteListPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
