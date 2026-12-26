const express = require('express');
const db = require('./database');

const app = express();

app.use(express.urlencoded({ extended: true }));

// Display HTML page
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

// Calculate and save student grade
app.post('/calculate', (req, res) => {

    const rollno = req.body.rollno;
    const name = req.body.name;
    const mark1 = Number(req.body.mark1);
    const mark2 = Number(req.body.mark2);
    const mark3 = Number(req.body.mark3);

    const total = mark1 + mark2 + mark3;
    const average = total / 3;

    let grade;

    if (average >= 90) {
        grade = "A";
    } else if (average >= 80) {
        grade = "B";
    } else if (average >= 70) {
        grade = "C";
    } else if (average >= 60) {
        grade = "D";
    } else {
        grade = "F";
    }

    const sql = "INSERT INTO students VALUES (?, ?, ?, ?, ?, ?, ?, ?)";

    const values = [ rollno, name, mark1, mark2, mark3, total,average,grade ];

    db.query(sql, values, (err, result) => {

        if (err) {
            return res.send("Database Error: " + err);
        }

        res.send(`
            <h2>Student Grade Result</h2>

            Roll Number: ${rollno}<br><br>
            Name: ${name}<br><br>
            Mark 1: ${mark1}<br><br>
            Mark 2: ${mark2}<br><br>
            Mark 3: ${mark3}<br><br>
            Total: ${total}<br><br>
            Average: ${average.toFixed(2)}<br><br>
            Grade: ${grade}<br><br>

            <a href="/">Go Back</a>
        `);
    });
});

// Search student result by roll number
app.post('/search', (req, res) => {

    const rollno = req.body.rollno;

    const sql = "SELECT * FROM students WHERE rollno = ?";

    db.query(sql, [rollno], (err, result) => {

        if (err) {
            return res.send("Database Error: " + err);
        }

        if (result.length > 0) {

            res.send(`
                <h2>Student Details</h2>

                Roll Number: ${result[0].rollno}<br><br>
                Name: ${result[0].name}<br><br>
                Mark 1: ${result[0].mark1}<br><br>
                Mark 2: ${result[0].mark2}<br><br>
                Mark 3: ${result[0].mark3}<br><br>
                Total: ${result[0].total}<br><br>
                Average: ${result[0].average}<br><br>
                Grade: ${result[0].grade}<br><br>

                <a href="/">Go Back</a>
            `);

        } else {

            res.send(`
                <h2>Student Not Found!</h2>
                <a href="/">Go Back</a>
            `);
        }
    });
});

// Start server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});