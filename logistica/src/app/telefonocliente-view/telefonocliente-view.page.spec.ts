import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TelefonoclienteViewPage } from './telefonocliente-view.page';

describe('TelefonoclienteViewPage', () => {
  let component: TelefonoclienteViewPage;
  let fixture: ComponentFixture<TelefonoclienteViewPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(TelefonoclienteViewPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
