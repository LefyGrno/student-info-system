const SUPABASE_URL = "https://kjasqrciqhsvedazjyrh.supabase.co";
const SUPABASE_KEY = "sb_publishable_xJ-I4RPadCeP9bJAO9kVDA_XVIAm1b0";

const db = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const studentNumber = document.getElementById("studentNumber");
const fullName = document.getElementById("fullName");
const course = document.getElementById("course");
const email = document.getElementById("email");
const studentList = document.getElementById("studentList");

function showToast(message, isError = false) {
  const toast = document.createElement("div");
  toast.className = "toast";

  if (isError) {
    toast.style.color = "#f87171"; 
    toast.style.borderLeftColor = "#f87171";
  }
  
  toast.innerText = message;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = "slideOut 0.3s ease forwards";
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

async function addStudent() {
  if (!studentNumber.value || !fullName.value || !course.value || !email.value) {
    showToast("Please fill in all fields.", true);
    return;
  }

  const record = {
    student_number: studentNumber.value,
    full_name: fullName.value,
    course: course.value,
    email: email.value
  };

  const { data, error } = await db
    .from("students")
    .insert(record)
    .select();

  if (error) {
    showToast("Error saving: " + error.message, true);
    return;
  }

  showToast("✓ Student saved successfully!");

  studentNumber.value = "";
  fullName.value = "";
  course.value = "";
  email.value = "";

  setTimeout(loadStudents, 500);
}

async function loadStudents() {
  const { data, error } = await db
    .from("students")
    .select("*")
    .order("id", { ascending: false });

  if (error) {
    console.error("Fetch error:", error);
    studentList.innerHTML = `<p style="color: #f87171; border-left-color: #f87171; padding: 16px; background: #111827;">Error loading students: ${error.message}</p>`;
    return;
  }

  if (!data || data.length === 0) {
    studentList.innerHTML = ""; 
  } else {
    studentList.innerHTML = data.map(s =>
      `<p>
        <b>${s.full_name}</b><br>
        ${s.student_number} | ${s.course}<br>
        <span style="font-size: 0.85em; opacity: 0.8;">${s.email}</span>
      </p>`
    ).join("");
  }
}

loadStudents();