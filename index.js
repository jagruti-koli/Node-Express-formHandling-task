const express = require('express');
const app = express();
const url = require('url')

app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

// view engine setup
app.set('view engine', 'ejs');

// Home page
app.get('/', (req, res) => {
    res.render('home.ejs', { data: {} });
});

app.get('/saveform', (req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const data = parsedUrl.query;
    res.render('home.ejs', { data })
})

app.get('/productform', (req, res) => {
    res.render('productform.ejs');
});

// Form submit
app.post('/saveform', (req, res) => {
    res.render('home.ejs', { data: req.body });
});

const PORT = 5000
const HOST = '127.0.0.1'
app.listen(PORT, HOST, () => {
    console.log(`Server running on http://${HOST}:${PORT} `);
});
