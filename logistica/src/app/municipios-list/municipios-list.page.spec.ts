import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MunicipiosListPage } from './municipios-list.page';

describe('MunicipiosListPage', () => {
  let component: MunicipiosListPage;
  let fixture: ComponentFixture<MunicipiosListPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MunicipiosListPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
