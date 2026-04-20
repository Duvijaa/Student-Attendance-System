import { ComponentFixture, TestBed } from '@angular/core/testing';
// 1. Ensure the import name matches your class name
import { ReportComponent } from './report'; 

describe('ReportComponent', () => {
  // 2. Change 'Report' to 'ReportComponent'
  let component: ReportComponent;
  let fixture: ComponentFixture<ReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReportComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges(); // Use detectChanges instead of whenStable for simple init
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
