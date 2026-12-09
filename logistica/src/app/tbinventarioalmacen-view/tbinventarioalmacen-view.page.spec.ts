import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TbinventarioalmacenViewPage } from './tbinventarioalmacen-view.page';

describe('TbinventarioalmacenViewPage', () => {
  let component: TbinventarioalmacenViewPage;
  let fixture: ComponentFixture<TbinventarioalmacenViewPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(TbinventarioalmacenViewPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
