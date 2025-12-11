const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const EmployeeModel = require('./models/Employee');


const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect('mongodb://127.0.0.1:27017/employe');

app.post('/register', async (req, res) => {
    const { name, email, password } = req.body;

    EmployeeModel.create({ name, email, password })
    .then((employee) => {
        res.status(201).json({ message: 'User registered successfully', employee });
    })
    .catch((error) => {
        res.status(500).json({ message: 'Error registering user', error });
    });
});


app.post('/login', async (req, res) => {
    const { email, password } = req.body;

    EmployeeModel.findOne({ email, password })
    .then((user) => {
        if (user.password === password) {
            res.status(200).json({ message: 'Login successful', user });
        } else {
            res.status(401).json({ message: 'Invalid email or password' });
        }
    })
    .catch((error) => {
        res.status(500).json({ message: 'Error logging in', error });
    });
});    

app.listen(5000, () => {
    console.log('Server is running on port 5000');
});