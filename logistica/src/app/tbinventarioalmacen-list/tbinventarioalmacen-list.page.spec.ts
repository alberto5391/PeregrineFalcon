import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TbinventarioalmacenListPage } from './tbinventarioalmacen-list.page';

describe('TbinventarioalmacenListPage', () => {
  let component: TbinventarioalmacenListPage;
  let fixture: ComponentFixture<TbinventarioalmacenListPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(TbinventarioalmacenListPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
