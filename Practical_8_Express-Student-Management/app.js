const express = require('express');
const app = express();
const PORT = 3000;

// Set EJS as template engine
app.set('view engine', 'ejs');

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Sample student data
let students = [
    { id: 1, name: 'Rahul Sharma', course: 'MCA' },
    { id: 2, name: 'Priya Singh', course: 'BCA' },
    { id: 3, name: 'Amit Kumar', course: 'B.Tech' }
];

// GET Route 1: Home page
app.get('/', (req, res) => {
    res.render('index');
});

// GET Route 2: About page
app.get('/about', (req, res) => {
    res.render('about');
});

// GET Route 3: Display students
app.get('/students', (req, res) => {
    res.render('students', { students });
});

// GET Route 4: Add student form
app.get('/add-student', (req, res) => {
    res.render('add-student');
});

// POST Route 5: Add a new student
app.post('/add-student', (req, res) => {
    const { name, course } = req.body;

    if (!name || !course) {
        return res.status(400).send('Please enter all details.');
    }

    students.push({
        id: students.length + 1,
        name,
        course
    });

    res.redirect('/students');
});

// GET Route 6: Contact page
app.get('/contact', (req, res) => {
    res.render('contact');
});

// POST Route 7: Contact form submission
app.post('/contact', (req, res) => {
    const { name, email, message } = req.body;

    res.render('success', {
        name,
        email,
        message
    });
});

// 404 Route
app.use((req, res) => {
    res.status(404).send('404 - Page Not Found');
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});