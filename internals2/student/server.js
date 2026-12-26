
const express = require('express');
const db = require('./database');

const app = express();

app.use(express.urlencoded({ extended: true }));

// Display HTML page
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

// Search student details
app.post('/search', (req, res) => {

    const rollno = req.body.rollno;

    const sql = "SELECT * FROM students WHERE rollno = ?";

    db.query(sql, [rollno], (err, result) => {

        if (err) {
            return res.send("Database Error");
        }

        if (result.length > 0) {

            res.send(`
                <h2>Student Details</h2>

                Roll Number: ${result[0].rollno}<br><br>

                Name: ${result[0].name}<br><br>

                Department: ${result[0].department}<br><br>

                Semester: ${result[0].semester}<br><br>

                Mark: ${result[0].mark}<br><br>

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
