// ==================================
// 1. Student Class
// ==================================

class Student {

    #grades;
    #attendance;

    constructor(id, name, grades, attendance) {

        if (!name || name.trim() === "") {
            throw new Error("Please enter student name");
        }

        this.id = id;
        this.name = name.trim();

        this.grades = grades;
        this.attendance = attendance;
    }

    // Grades Setter
    set grades(value) {

        if (!Array.isArray(value) || value.length !== 3) {
            throw new Error("Please enter all three grades");
        }

        let checkedGrades = value.map(grade => {

            if (grade === "" || grade === null || grade === undefined) {
                throw new Error("Grade fields cannot be empty");
            }

            let number = Number(grade);

            if (isNaN(number) || number < 0 || number > 100) {
                throw new Error("Grades must be between 0 and 100");
            }

            return number;
        });

        this.#grades = checkedGrades;
    }

    get grades() {
        return this.#grades;
    }

    // Attendance Setter
    set attendance(value) {

        if (value === "" || value === null || value === undefined) {
            throw new Error("Please enter attendance percentage");
        }

        let number = Number(value);

        if (isNaN(number) || number < 0 || number > 100) {
            throw new Error("Attendance must be between 0 and 100");
        }

        this.#attendance = number;
    }

    get attendance() {
        return this.#attendance;
    }

    // Calculate Average
    calculateAverage() {

        let total = this.#grades.reduce(
            (sum, grade) => sum + grade, 0
        );

        return total / this.#grades.length;
    }

    // Get Grade
    getGrade() {

        let average = this.calculateAverage();

        if (average >= 90) return "A";
        else if (average >= 80) return "B";
        else if (average >= 70) return "C";
        else if (average >= 60) return "D";
        else if (average >= 50) return "E";
        else return "F";
    }

    // Get Student Result
    getResult() {

        return {
            id: this.id,
            name: this.name,
            average: this.calculateAverage(),
            grade: this.getGrade(),
            attendance: this.attendance
        };
    }
}


// ==================================
// 2. Students Array
// ==================================

let studentsList = [];

let studentCounter = 1;


// ==================================
// 3. Get HTML Elements
// ==================================

const studentName = document.getElementById("studentName");

const grade1 = document.getElementById("grade1");
const grade2 = document.getElementById("grade2");
const grade3 = document.getElementById("grade3");

const attendance = document.getElementById("attendance");

const addStudentButton = document.getElementById("addStudent");

const mercyButton = document.getElementById("mercyButton");

const errorMessage = document.getElementById("errorMessage");

const studentsListBox = document.getElementById("studentsList");

const finalReport = document.getElementById("finalReport");


// ==================================
// 4. Add Student Button
// ==================================

addStudentButton.onclick = function () {

    try {

        errorMessage.textContent = "";

        let name = studentName.value;

        let grades = [
            grade1.value,
            grade2.value,
            grade3.value
        ];

        let studentAttendance = attendance.value;

        // Create New Student Object
        let newStudent = new Student(
            studentCounter,
            name,
            grades,
            studentAttendance
        );

        // Add Student To Array
        studentsList.push(newStudent);

        studentCounter++;

        // Display Student
        studentsListBox.innerHTML += `
            <div class="alert alert-info">
                <strong>${newStudent.name}</strong>
                <br>
                Average: ${newStudent.calculateAverage().toFixed(2)}
                <br>
                Grade: ${newStudent.getGrade()}
                <br>
                Attendance: ${newStudent.attendance}%
            </div>
        `;

        // Clear Inputs
        studentName.value = "";
        grade1.value = "";
        grade2.value = "";
        grade3.value = "";
        attendance.value = "";

    }

    catch (error) {

        errorMessage.textContent = error.message;

    }

};


// ==================================
// 5. Mercy Committee
// ==================================

mercyButton.onclick = function () {

    errorMessage.textContent = "";

    // Filter Students Between 40 and 49
    let weakStudents = studentsList.filter(student => {

        let average = student.calculateAverage();

        return average >= 40 && average <= 49;

    });


    // Check If There Are Weak Students
    if (weakStudents.length === 0) {

        finalReport.innerHTML = `
            <div class="alert alert-warning">
                No students need the Mercy Committee.
            </div>
        `;

        return;
    }


    // Map: Add 5 Mercy Marks
    let mercyStudents = weakStudents.map(student => {

        return {
            name: student.name,
            oldAverage: student.calculateAverage(),
            newAverage: student.calculateAverage() + 5
        };

    });


    // Reduce: Calculate New General Average
    let totalAverage = mercyStudents.reduce(
        (total, student) => total + student.newAverage,
        0
    );

    let generalAverage = totalAverage / mercyStudents.length;


    // Display Final Report
    finalReport.innerHTML = `

        <div class="alert alert-success">

            <h4>Mercy Committee Final Report</h4>

            <p>
                Number of Weak Students:
                <strong>${mercyStudents.length}</strong>
            </p>

            <h5>Students Names and New Averages:</h5>

            <ul>
                ${mercyStudents.map(student => `
                    <li>
                        ${student.name}
                        - Old Average: ${student.oldAverage.toFixed(2)}
                        - New Average: ${student.newAverage.toFixed(2)}
                    </li>
                `).join("")}
            </ul>

            <hr>

            <h5>
                General Average After Mercy:
                ${generalAverage.toFixed(2)}
            </h5>

        </div>

    `;

};