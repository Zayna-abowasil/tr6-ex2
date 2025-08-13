// scripts/models/student.model.js
export class Student {
  constructor(id, name, csharp, html, math, password) {
    this.id = id;
    this.name = name;
    this.csharp = csharp;
    this.html = html;
    this.math = math;
    this.password = password;
  }

  getAverage() {
    const grades = [this.csharp, this.html, this.math];
    return grades.reduce((a, b) => a + b, 0) / grades.length;
  }

  subjectsAbove80() {
    const map = {
      "C#": this.csharp,
      "HTML": this.html,
      "Math": this.math,
    };
    return Object.entries(map)
      .filter(([, grade]) => grade > 80)
      .map(([subj]) => subj);
  }
}
