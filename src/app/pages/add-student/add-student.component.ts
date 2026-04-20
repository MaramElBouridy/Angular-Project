import { Component } from '@angular/core';
import { Student } from '../../models/students';
import { StudentsService } from '../../services/students.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-add-student',
  templateUrl: './add-student.component.html',
  styleUrls: ['./add-student.component.css']
})
export class AddStudentComponent {

  student: Student = {} as Student;
  constructor(
    private studentsService: StudentsService,
    private router: Router
  ){}

  addStudent(form: any) {
  const newStudent = {
    id: Date.now(),
    ...form.value,
    isActive: true
  };

  this.studentsService.addStudent(newStudent);
  form.reset();

  this.router.navigate(['/students']);
}

  

}
