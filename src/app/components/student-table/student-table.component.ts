import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Student } from '../../models/students';

@Component({
  selector: 'app-student-table',
  templateUrl: './student-table.component.html',
  styleUrls: ['./student-table.component.css']
})
export class StudentTableComponent {

  @Input() students: Student[] = [];
  @Output() delete = new EventEmitter<number>();

}
