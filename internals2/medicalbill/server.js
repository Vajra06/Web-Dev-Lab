
const express = require('express');
const db = require('./database');

const app = express();

app.use(express.urlencoded({ extended: true }));

// Display HTML page
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

// Calculate medicine bill
app.post('/calculate', (req, res) => {

    const name = req.body.name;
    const medicine = req.body.medicine;
    const quantity = Number(req.body.quantity);
    const price = Number(req.body.price);

    const total = quantity * price;

    const discount = total * 10 / 100;

    const final_amount = total - discount;

    // Insert details into database
    const sql = "INSERT INTO bills (customer_name, medicine_name, quantity, price, total, discount, final_amount) VALUES (?, ?, ?, ?, ?, ?, ?)";

    db.query(sql, [name, medicine, quantity, price, total, discount, final_amount], (err, result) => {
        if (err) {
            return res.send("Database Error");
        }

        res.send(`
            <h2>Medicine Bill</h2>

            Customer Name: ${name}<br><br>

            Medicine Name: ${medicine}<br><br>

            Quantity: ${quantity}<br><br>

            Price per Unit: Rs. ${price}<br><br>

            Total Amount: Rs. ${total.toFixed(2)}<br><br>

            Discount (10%): Rs. ${discount.toFixed(2)}<br><br>

            <h3>Final Amount: Rs. ${final_amount.toFixed(2)}</h3>

            <h3>Bill Saved Successfully!</h3>

            <a href="/">Go Back</a>
        `);

    });

});

// Start server
app.listen(3001, () => {
    console.log("Server running on port 3001");
});
