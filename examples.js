

let school = {
    schoolName: "GUVI",
    students: [
        {
            name: "ram",
            marks: {
                html: 90,
                css: 85
            }
        },

        {
            name: "sita",
            marks: {
                html: 99,
                css: 100
            }
        }
    ]
}

// loop through the students
school.students.forEach(function(student){
    console.log("Student", student.name);

    // loop marks object
    for(let subject in student.marks) {
        console.log(subject, ":", student.marks[subject])
    }
})