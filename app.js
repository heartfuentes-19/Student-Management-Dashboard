import { getStudentsAPI, addStudentsAPI } from './api.js';

let localStudent = []; // Fixed: Named to singular 'localStudent' per prompt requirements 
const studentForm = document.querySelector('#studentForm'); // [cite: 12]
const studentTableBody = document.querySelector('#studentTableBody'); // [cite: 12]

const renderTable = (dataArray) => {
    studentTableBody.innerHTML = '';
    
    // Check if dataArray has elements. If not, display "No student records found." 
    if (!dataArray || dataArray.length === 0) {
        studentTableBody.innerHTML = `
        <tr>
            <td colspan="4" style="text-align: center; font-style: italic;">No student records found.</td>
        </tr>
        `; // Fixed: Changed text to match instruction requirement exactly 
        return;
    }

    dataArray.forEach((student, index) => {
        const row = document.createElement('tr');
        // Table columns consist of row number (#), first name, last name, and email [cite: 16]
        row.innerHTML = `     
            <td>${index + 1}</td>
            <td>${student.firstName}</td>
            <td>${student.lastName}</td>            
            <td>${student.email}</td>
        `;
        studentTableBody.appendChild(row);
    });
};

studentForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const firstNameValue = document.querySelector('#firstName').value.trim();
    const lastNameValue = document.querySelector('#lastName').value.trim();
    const emailValue = document.querySelector('#email').value.trim();

    if (!firstNameValue || !lastNameValue || !emailValue) {
        alert('Please fill out all input fields!'); 
        return;
    }

    const studentData = {
        firstName: firstNameValue,
        lastName: lastNameValue,
        email: emailValue
    };
    addStudentsAPI(studentData);

    localStudent = getStudentsAPI();

    renderTable(localStudent);

    studentForm.reset();
});

const initApp = () => {
    localStudent = getStudentsAPI();

    renderTable(localStudent);
};

initApp();