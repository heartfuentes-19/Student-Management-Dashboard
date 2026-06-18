export const mockStudentDb = [
  {
    id: 1779353927081, 
    firstName: "Heart",
    lastName: "Fuentes",
    email: "heart.fuentes@gmail.com",
  },
  {
    id: 1779353927082, 
    firstName: "Juan",
    lastName: "Garcia",
    email: "juan.garcia@gmail.com",
  },
];

export function getStudentsAPI() {
  return mockStudentDb;
}

export function addStudentsAPI(newStudentData) {
  const savedStudent = {
    id: Date.now(), 
    firstName: newStudentData.firstName,
    lastName: newStudentData.lastName,
    email: newStudentData.email
  };

  mockStudentDb.push(savedStudent);
  return savedStudent;
}

console.log("Initial DB State:", getStudentsAPI());
console.log("\n");

const newStudent = {
  firstName: "Katherine",
  lastName: "Garcia",
  email: "katherine.garcia@gmail.com"
};
const addedStudent = addStudentsAPI(newStudent);
console.log("Returned Saved Object:", addedStudent);
console.log("\n");

console.log("Updated DB State:", getStudentsAPI());