// scripts/main.js
import { Student } from "./models/student.model.js";
import {
  saveStudent,
  setLoggedIn,
  handleLoginSubmit,
  guardDetailsAndRender,
} from "./functions.js";

function main() {
  // ننشئ طالب واحد ثابت للجلسة (mock data)
  // بإمكانك تعديل القيم كما تريد
  const demoStudent = new Student(
    "123456789",     // id
    "Shay Cohen",    // name
    92,              // csharp
    88,              // html
    74,              // math
    "Pa$$w0rd!"      // password
  );

  // نخزن الطالب في sessionStorage إذا لم يكن موجودًا
  if (!sessionStorage.getItem("student")) {
    saveStudent(demoStudent);
    setLoggedIn(false); // بدايةً ليس مسجل دخول
  }

  const path = window.location.pathname;

  // ربط الأحداث بحسب الصفحة الحالية
  if (path.endsWith("index.html") || path === "/" || path === "") {
    const form = document.querySelector("#loginForm");
    form?.addEventListener("submit", handleLoginSubmit);
  }

  if (path.endsWith("details.html")) {
    guardDetailsAndRender();
  }
}

main();
