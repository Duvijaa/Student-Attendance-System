import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-report',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './report.html'
})
export class ReportComponent {
  @Input() studentData: any[] = [];

  getStats() {
    // These values update automatically when [studentData] changes in parent
    return {
      present: this.studentData.filter(s => s.status === 'Present').length,
      absent: this.studentData.filter(s => s.status === 'Absent').length
    };
  }

  printReport() {
    window.print(); // Accesses browser print dialog
  }
}
