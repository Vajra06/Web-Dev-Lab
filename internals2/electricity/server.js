//importing modules
const express = require('express');
const db = require('./database');

//creating the application
const app = express();

//reading form data
app.use(express.urlencoded({ extended: true }));

// Display HTML page
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

// Calculate bill
app.post('/calculate', (req, res) => {

    const name = req.body.name;
    const meter = req.body.meter;
    const units = Number(req.body.units);
    const amount = units * 5;
    const sql = 
    "INSERT INTO bills (name, meter, units, amount) VALUES (?, ?, ?, ?)";

    db.query(sql, [name, meter, units, amount], (err, result) => {

        if (err) {
            return res.send("Database Error");
        }

        res.send(`
            <h2>Electricity Bill</h2>
            Customer Name: ${name}<br><br>
            Meter Number: ${meter}<br><br>
            Units Consumed: ${units}<br><br>
            Total Bill: Rs. ${amount}<br><br>
            <h3>Bill Saved Successfully!</h3>
            <a href="/">Go Back</a>
        `);
    });
});
// Start server
app.listen(3001, () => {
    console.log("Server running on port 3001");
});
