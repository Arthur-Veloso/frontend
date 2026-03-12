// Array of student objects
const arrStudent = [
    { firstName: "John", lastName: "Doe", email: "john.doe@email.com", grade: 85 },
    { firstName: "Sarah", lastName: "Smith", email: "sarah.smith@email.com", grade: 92 },
    { firstName: "Alex", lastName: "Brown", email: "alex.brown@email.com", grade: 78 },
    { firstName: "Emily", lastName: "Johnson", email: "emily.johnson@email.com", grade: 88 },
    { firstName: "Michael", lastName: "Davis", email: "michael.davis@email.com", grade: 90 },
    { firstName: "Laura", lastName: "Wilson", email: "laura.wilson@email.com", grade: 81 },
    { firstName: "Daniel", lastName: "Taylor", email: "daniel.taylor@email.com", grade: 75 },
    { firstName: "Olivia", lastName: "Martinez", email: "olivia.martinez@email.com", grade: 95 },
    { firstName: "James", lastName: "Anderson", email: "james.anderson@email.com", grade: 69 },
    { firstName: "Sophia", lastName: "Thomas", email: "sophia.thomas@email.com", grade: 87 }
];

// Create and add H1 title
const title = document.createElement("h1");
title.textContent = "List of Students";
document.body.prepend(title);

// Create table
const table = document.createElement("table");
table.border = "1";

// Table headings
table.innerHTML = `
    <tr>
        <th>First Name</th>
        <th>Last Name</th>
        <th>Email</th>
        <th>Grade</th>
    </tr>
`;

// Populate table using forEach
arrStudent.forEach(student => {
    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${student.firstName}</td>
        <td>${student.lastName}</td>
        <td>${student.email}</td>
        <td>${student.grade}</td>
    `;

    table.appendChild(row);
});

// Append table to page
document.body.appendChild(table);
