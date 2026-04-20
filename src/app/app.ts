import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// Import your custom components
import { AttendanceComponent } from './attendance/attendance';
import { ReportComponent } from './report/report';

@Component({
  selector: 'app-root',
  standalone: true,
  // Add AttendanceComponent and ReportComponent to the imports array
  imports: [RouterOutlet, AttendanceComponent, ReportComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // Use a signal for the title (standard in new Angular projects)
  protected readonly title = signal('student-management-system');
}
