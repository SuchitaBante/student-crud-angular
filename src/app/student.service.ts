import { Injectable } from '@angular/core';
import { Student } from './student';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private key = 'students';

  getStudents(): Student[] {
    return JSON.parse(localStorage.getItem(this.key) || '[]');
  }

  saveStudents(data: Student[]) {
    localStorage.setItem(this.key, JSON.stringify(data));
  }

  addStudent(student: Student) {
    const data = this.getStudents();
    data.push(student);
    this.saveStudents(data);
  }

  deleteStudent(id: number) {
    const data = this.getStudents().filter(s => s.id !== id);
    this.saveStudents(data);
  }

  updateStudent(student: Student) {
    const data = this.getStudents().map(s =>
      s.id === student.id ? student : s
    );
    this.saveStudents(data);
  }
}