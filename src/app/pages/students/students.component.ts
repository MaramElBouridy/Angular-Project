import { Component } from '@angular/core';
import { StudentsService } from '../../services/students.service';

@Component({
  selector: 'app-students',
  templateUrl: './students.component.html',
  styleUrls: ['./students.component.css']
})
export class StudentsComponent {

  students$ = this.studentsService.students$;

  constructor(private studentsService: StudentsService) {}

  onDelete(id: number) {
    this.studentsService.deleteStudent(id);
  }
}
