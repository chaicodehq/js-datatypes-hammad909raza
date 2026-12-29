/**
 * 📝 School Report Card Generator
 *
 * Sharma ji ke bete ka report card generate karna hai! Student ka naam aur
 * subjects ke marks milenge, tujhe pura analysis karke report card banana hai.
 *
 * Rules:
 *   - student object: { name: "Rahul", marks: { maths: 85, science: 92, ... } }
 *   - Calculate using Object.values() and array methods:
 *     - totalMarks: sum of all marks (use reduce)
 *     - percentage: (totalMarks / (numSubjects * 100)) * 100,
 *       rounded to 2 decimal places using parseFloat(val.toFixed(2))
 *     - grade based on percentage:
 *       "A+" (>= 90), "A" (>= 80), "B" (>= 70), "C" (>= 60), "D" (>= 40), "F" (< 40)
 *     - highestSubject: subject name with highest marks (use Object.entries)
 *     - lowestSubject: subject name with lowest marks
 *     - passedSubjects: array of subject names where marks >= 40 (use filter)
 *     - failedSubjects: array of subject names where marks < 40
 *     - subjectCount: total number of subjects (Object.keys().length)
 *   - Hint: Use Object.keys(), Object.values(), Object.entries(),
 *     reduce(), filter(), map(), Math.max(), Math.min(), toFixed()
 *
 * Validation:
 *   - Agar student object nahi hai ya null hai, return null
 *   - Agar student.name string nahi hai ya empty hai, return null
 *   - Agar student.marks object nahi hai ya empty hai (no keys), return null
 *   - Agar koi mark valid number nahi hai (not between 0 and 100 inclusive),
 *     return null
 *
 * @param {{ name: string, marks: Object<string, number> }} student
 * @returns {{ name: string, totalMarks: number, percentage: number, grade: string, highestSubject: string, lowestSubject: string, passedSubjects: string[], failedSubjects: string[], subjectCount: number } | null}
 *
 * @example
 *   generateReportCard({ name: "Rahul", marks: { maths: 85, science: 92, english: 78 } })
 *   // => { name: "Rahul", totalMarks: 255, percentage: 85, grade: "A",
 *   //      highestSubject: "science", lowestSubject: "english",
 *   //      passedSubjects: ["maths", "science", "english"], failedSubjects: [],
 *   //      subjectCount: 3 }
 *
 *   generateReportCard({ name: "Priya", marks: { maths: 35, science: 28 } })
 *   // => { name: "Priya", totalMarks: 63, percentage: 31.5, grade: "F", ... }
 */
export function generateReportCard(student) {
  // Your code here
  if (typeof student !== "object" || student === null || Array.isArray(student)) return null;
  if (typeof student.name !== "string" || student.name === "") return null;
  if (typeof student.marks !== "object" ||  student.marks === null || Array.isArray(student.marks) || Object.keys(student.marks).length === 0) return null;
  if ((Object.values(student.marks).some((mark) => !Number.isFinite(mark) || mark < 0  || mark > 100  )) === true ) return null;
  const totalMarksArray = Object.values(student.marks);
  const totalMarks = totalMarksArray.reduce((acc , curr) => acc + curr , 0);
  const marksPercentage = (totalMarks / (totalMarksArray.length * 100)) * 100;
  const fixedPercentage = parseFloat(marksPercentage.toFixed(2));
  let grade = "";
  if(fixedPercentage >= 90) {
    grade = "A+"; 
  } else if(fixedPercentage >= 80) {
    grade = "A";
  } else if(fixedPercentage >= 70) {
    grade = "B";
  } else if(fixedPercentage >= 60) {
    grade = "C";
  } else if(fixedPercentage >= 40) {
    grade = "D";
  } else {
    grade = "F";
  }
  const subjects = Object.entries(student.marks);
  const subjectMarks = subjects.map((subject) => subject[1]);
  const highestMarks = Math.max(...subjectMarks);
  const lowestMarks = Math.min(...subjectMarks);
  const highestMarksSubject = subjects.find((subject) => subject[1] === highestMarks);
  const lowestMarksSubject = subjects.find((subject) => subject[1] === lowestMarks);
  const highestSubject = highestMarksSubject[0];
  const lowestSubject = lowestMarksSubject[0];
  const passedSubjectsArray = subjects.filter((subject) => subject[1] >= 40 );
  const passedSubjects = passedSubjectsArray.map((subject) => subject[0])
  const failedSubjectsArray = subjects.filter((subject) => subject[1] < 40);
  const failedSubjects = failedSubjectsArray.map((subject) => subject[0]);
  const subjectsCount = Object.keys(student.marks).length;
  const finalReport = {"name": `${student.name}`, 
                      "totalMarks": totalMarks, 
                      "percentage": fixedPercentage, 
                      "grade": `${grade}`, 
                      "highestSubject": `${highestSubject}`, 
                      "lowestSubject": `${lowestSubject}`, 
                      "passedSubjects": passedSubjects, 
                      "failedSubjects": failedSubjects, 
                      "subjectCount": subjectsCount,
                    };
  return finalReport;
}
