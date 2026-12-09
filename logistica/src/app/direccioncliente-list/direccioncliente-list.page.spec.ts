import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DireccionclienteListPage } from './direccioncliente-list.page';

describe('DireccionclienteListPage', () => {
  let component: DireccionclienteListPage;
  let fixture: ComponentFixture<DireccionclienteListPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(DireccionclienteListPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
