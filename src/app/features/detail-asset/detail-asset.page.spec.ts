import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DetailAssetPage } from './detail-asset.page';

describe('DetailAssetPage', () => {
  let component: DetailAssetPage;
  let fixture: ComponentFixture<DetailAssetPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(DetailAssetPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
