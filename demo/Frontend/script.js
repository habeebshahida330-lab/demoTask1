
const API_URL = "http://localhost:9093/api/courses";

const courseForm = document.getElementById("courseForm");
const courseTable = document.getElementById("courseTable");

let courses = [];

// GET - Fetch all courses
async function loadCourses() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to fetch courses");
        }

        courses = await response.json();
        displayCourses(courses);

    } catch (error) {
        courseTable.innerHTML =
            `<tr><td colspan="8">${error.message}</td></tr>`;
        console.error(error);
    }
}

// Display courses in table
function displayCourses(data) {
    courseTable.innerHTML = "";

    if (data.length === 0) {
        courseTable.innerHTML =
            `<tr><td colspan="8">No courses available</td></tr>`;
        return;
    }

    data.forEach(course => {
        const row = document.createElement("tr");

        const values = [
            course.courseId,
            course.courseName,
            course.courseCode,
            course.duration + " Months",
            course.fees,
            course.instructorName,
            course.description
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value ?? "";
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";
        editButton.onclick = () => editCourse(course);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.onclick = () => deleteCourse(course.courseId);

        actionCell.append(editButton, deleteButton);
        row.appendChild(actionCell);

        courseTable.appendChild(row);
    });
}

// POST - Add or PUT - Update course
courseForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const id = document.getElementById("courseId").value;

    const course = {
        courseName: document.getElementById("courseName").value,
        courseCode: document.getElementById("courseCode").value,
        duration: Number(document.getElementById("duration").value),
        fees: Number(document.getElementById("fees").value),
        instructorName: document.getElementById("instructorName").value,
        description: document.getElementById("description").value
    };

    try {
        const response = await fetch(
            id ? `${API_URL}/${id}` : API_URL,
            {
                method: id ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(course)
            }
        );

        if (!response.ok) {
            throw new Error("Unable to save course. Check course code and server.");
        }

        alert(id ? "Course updated successfully!" : "Course added successfully!");

        courseForm.reset();
        resetForm();
        loadCourses();

    } catch (error) {
        alert(error.message);
        console.error(error);
    }
});

// Edit course
function editCourse(course) {
    document.getElementById("courseId").value = course.courseId;
    document.getElementById("courseName").value = course.courseName;
    document.getElementById("courseCode").value = course.courseCode;
    document.getElementById("duration").value = course.duration;
    document.getElementById("fees").value = course.fees;
    document.getElementById("instructorName").value = course.instructorName;
    document.getElementById("description").value = course.description;

    document.getElementById("formTitle").textContent = "Update Course";
    document.getElementById("submitBtn").textContent = "Update Course";
    document.getElementById("cancelBtn").hidden = false;

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// DELETE - Delete course
async function deleteCourse(id) {
    if (!confirm("Are you sure you want to delete this course?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to delete course");
        }

        alert("Course deleted successfully!");
        loadCourses();

    } catch (error) {
        alert(error.message);
        console.error(error);
    }
}

// Reset form
function resetForm() {
    document.getElementById("courseId").value = "";
    document.getElementById("formTitle").textContent = "Add New Course";
    document.getElementById("submitBtn").textContent = "Add Course";
    document.getElementById("cancelBtn").hidden = true;
}

// Cancel editing
document.getElementById("cancelBtn").addEventListener("click", () => {
    courseForm.reset();
    resetForm();
});

// Search courses
document.getElementById("searchInput").addEventListener("input", function() {
    const search = this.value.toLowerCase();

    const filteredCourses = courses.filter(course =>
        [
            course.courseName,
            course.courseCode,
            course.instructorName
        ].some(value => String(value ?? "").toLowerCase().includes(search))
    );

    displayCourses(filteredCourses);
});

// Load courses when page opens
loadCourses();
