import { Component, OnInit } from '@angular/core';
import { Student } from '../student';
import { StudentService } from '../student.service';

@Component({
  selector: 'app-student',
  templateUrl: './student.component.html',
  styleUrls: ['./student.component.css']
})
export class StudentComponent implements OnInit {

  students: Student[] = [];

  student: Student = {
    id: 0,
    firstName: '',
    lastName: '',
    email: '',
    contact: '',
    isConfirm: false
  };

  editMode = false;

  constructor(private service: StudentService) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents() {
    this.students = this.service.getStudents();
  }

  onSubmit() {
    if (this.editMode) {
      this.service.updateStudent(this.student);
      this.editMode = false;
    } else {
      this.student.id = new Date().getTime();
      this.service.addStudent(this.student);
    }

    this.reset();
    this.loadStudents();
  }

  editStudent(s: Student) {
    this.student = { ...s };
    this.editMode = true;
  }

  deleteStudent(id: number) {
    this.service.deleteStudent(id);
    this.loadStudents();
  }

  reset() {
    this.student = {
      id: 0,
      firstName: '',
      lastName: '',
      email: '',
      contact: '',
      isConfirm: false
    };
  }
}