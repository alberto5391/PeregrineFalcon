import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MunicipiosViewPage } from './municipios-view.page';

describe('MunicipiosViewPage', () => {
  let component: MunicipiosViewPage;
  let fixture: ComponentFixture<MunicipiosViewPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MunicipiosViewPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
