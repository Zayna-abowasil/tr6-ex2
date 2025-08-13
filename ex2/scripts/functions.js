// scripts/functions.js

export function saveStudent(student) {
  sessionStorage.setItem("student", JSON.stringify(student));
}

export function getStudent() {
  const raw = sessionStorage.getItem("student");
  return raw ? JSON.parse(raw) : null;
}

export function setLoggedIn(isLogged) {
  sessionStorage.setItem("loggedIn", isLogged ? "true" : "false");
}

export function isLoggedIn() {
  return sessionStorage.getItem("loggedIn") === "true";
}

// معالجة تسجيل الدخول في index.html
export function handleLoginSubmit(event) {
  event.preventDefault();

  const id = document.querySelector("#id").value.trim();
  const password = document.querySelector("#password").value;

  const student = getStudent();
  if (!student) {
    alert("No student data in session. Please reload the page.");
    return;
  }

  if (id === String(student.id) && password === student.password) {
    setLoggedIn(true);
    // الذهاب لصفحة التفاصيل
    window.location.href = "details.html";
  } else {
    alert("תעודת זהות או סיסמה שגויים.");
  }
}

// حماية صفحة التفاصيل + عرض البيانات
export function guardDetailsAndRender() {
  if (!isLoggedIn()) {
    alert("אין הרשאה לצפות בעמוד זה. יש להיכנס למערכת.");
    window.location.href = "index.html";
    return;
  }

  const student = getStudent();
  if (!student) {
    alert("Missing student data. Redirecting to login.");
    window.location.href = "index.html";
    return;
  }

  // تعبئة الحقول
  document.querySelector("#sId").textContent = student.id;
  document.querySelector("#sName").textContent = student.name;
  document.querySelector("#sCsharp").textContent = student.csharp;
  document.querySelector("#sHtml").textContent = student.html;
  document.querySelector("#sMath").textContent = student.math;

  // المعدّل
  const avg =
    (student.csharp + student.html + student.math) / 3;
  document.querySelector("#sAvg").textContent = avg.toFixed(2);

  // المواد > 80
  const above = [];
  if (student.csharp > 80) above.push("C#");
  if (student.html > 80) above.push("HTML");
  if (student.math > 80) above.push("Math");
  document.querySelector("#sAbove80").textContent =
    above.length ? above.join(", ") : "—";
}
