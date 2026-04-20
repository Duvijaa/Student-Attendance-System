import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReportComponent } from '../report/report';

@Component({
  selector: 'app-attendance',
  standalone: true,
  imports: [CommonModule, ReportComponent],
  templateUrl: './attendance.html' 
})
export class AttendanceComponent {
  students = [
    { id: 1, name: 'Arun Kumar', status: 'Pending' },
    { id: 2, name: 'Sita Devi', status: 'Pending' },
    { id: 3, name: 'Vijay R.', status: 'Pending' }
  ];

  mark(id: number, status: string) {
    // CRITICAL: We use .map() to create a NEW array reference.
    // Standard mutation like s.status = status will NOT update the UI.
    this.students = this.students.map(s => 
      s.id === id ? { ...s, status: status } : s
    );
  }
}
