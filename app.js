
const express = require('express');
const connectDB = require('./db/connection');
const path = require('path');
const User = require('./models/user'); 

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

connectDB();

const userRoutes = require('./routes/userRoutes');
app.use('/users', userRoutes);


app.get('/', async (req, res) => {
    try {
        const users = await User.find(); 
        res.render('userForm', { users }); 
    } catch (err) {
        res.status(500).send(err.message);
    }
});
 const port = 3000;
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
