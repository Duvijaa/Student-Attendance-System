import { ComponentFixture, TestBed } from '@angular/core/testing';
// 1. Ensure the import matches the actual file name and class name
import { AttendanceComponent } from './attendance'; 

describe('AttendanceComponent', () => {
  // 2. Rename 'Attendance' to 'AttendanceComponent'
  let component: AttendanceComponent;
  let fixture: ComponentFixture<AttendanceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      // 3. Import the actual component class
      imports: [AttendanceComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AttendanceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
