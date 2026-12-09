import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DireccionclienteViewPage } from './direccioncliente-view.page';

describe('DireccionclienteViewPage', () => {
  let component: DireccionclienteViewPage;
  let fixture: ComponentFixture<DireccionclienteViewPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(DireccionclienteViewPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
