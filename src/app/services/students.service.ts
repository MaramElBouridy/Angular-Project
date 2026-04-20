import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Student } from '../models/students';

@Injectable({
  providedIn: 'root'
})
export class StudentsService {

  private students = new BehaviorSubject<Student[]>([
    {
      id: 1,
      firstName: "Mostafa",
      lastName: "Ahmed",
      age: 21,
      gender: "Male",
      email: "ali@email.com",
      phone: "01000000000",
      address: "12 street, Cairo",
      city: "Cairo",
      country: "Egypt",
      department: "CS",
      level: 3,
      GPA: 3.2,
      enrollmentDate: "2023-09-01",
      isActive: true
    },
    {
      id: 2,
      firstName: "Ahmed",
      lastName: "Ibrahim",
      age: 20,
      gender: "Male",
      email: "ahmed@email.com",
      phone: "01005000000",
      address: "15 street, Cairo",
      city: "Cairo",
      country: "Egypt",
      department: "business",
      level: 2,
      GPA: 2.9,
      enrollmentDate: "2024-09-01",
      isActive: true
    },
    {
      id: 3,
      firstName: "Rana",
      lastName: "Mohamed",
      age: 19,
      gender: "Female",
      email: "Rana@email.com",
      phone: "01090000000",
      address: "10 street, Alex",
      city: "Alexandria",
      country: "Egypt",
      department: "Engineering",
      level: 1,
      GPA: 3,
      enrollmentDate: "2025-09-01",
      isActive: true
    }
  ]);

  students$ = this.students.asObservable();

  addStudent(student: Student) {
    const current = this.students.value;
    this.students.next([...current, student]);
  }

  deleteStudent(id: number) {
    const updated = this.students.value.filter(s => s.id !== id);
    this.students.next(updated);
  }

  getStudentById(id: number) {
    return this.students.value.find(s => s.id == id);
  }

  // constructor() { }
}
