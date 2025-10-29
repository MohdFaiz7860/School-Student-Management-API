const form = document.getElementById("studentForm");
const tableBody = document.getElementById("studentTableBody");

async function loadStudents() {
    const res = await fetch("/students");
    const students = await res.json();

    tableBody.innerHTML = students.map((s) => `
      <tr>
        <td>${s.id}</td>
        <td>${s.name}</td>
        <td>${s.cgpa}</td>
        <td class="actions">
          <button class="edit" onclick="editStudent(${s.id}, '${s.name}', '${s.cgpa}')">Edit</button>
          <button class="delete" onclick="deleteStudent(${s.id})">Delete</button>
        </td>
      </tr>
    `
    )
        .join("");
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const id = document.getElementById("studentId").value;
    const name = document.getElementById("studentName").value;
    const cgpa = document.getElementById("studentCgpa").value;

    // Check student exists first
    const checkRes = await fetch(`/students/${id}`);
    if (checkRes.ok) {
        // Update existing student
        await fetch(`/students/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, cgpa }),
        });
    } else {
        // Add new student
        await fetch("/students", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id, name, cgpa }),
        });
    }

    form.reset();
    loadStudents();
});

async function deleteStudent(id) {
    if (confirm("Are you sure you want to delete this student?")) {
        await fetch(`/students/${id}`, { method: "DELETE" });
        loadStudents();
    }
}

function editStudent(id, name, cgpa) {
    document.getElementById("studentId").value = id;
    document.getElementById("studentName").value = name;
    document.getElementById("studentCgpa").value = cgpa;
}

loadStudents();
