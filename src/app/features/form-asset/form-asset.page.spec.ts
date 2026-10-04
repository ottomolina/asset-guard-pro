import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormAssetPage } from './form-asset.page';

describe('FormAssetPage', () => {
  let component: FormAssetPage;
  let fixture: ComponentFixture<FormAssetPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(FormAssetPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
