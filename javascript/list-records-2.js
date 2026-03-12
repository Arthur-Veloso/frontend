const arrStudents = [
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

const container = document.getElementById("studentCards");

arrStudents.forEach(student => {
    const card = document.createElement("div");

    card.className = "bg-gray-800 rounded-lg p-5 shadow-md border border-gray-700 hover:border-accent transition";

    card.innerHTML = `
        <h2 class="text-xl font-semibold text-accent mb-2">
            ${student.firstName} ${student.lastName}
        </h2>
        <p class="text-sm text-gray-300"><strong>Email:</strong> ${student.email}</p>
        <p class="text-sm text-gray-300 mt-1"><strong>Grade:</strong> ${student.grade}</p>
    `;

    container.appendChild(card);
});
