const express = require('express');
const path = require('path');
const orderRoutes = require('./routes/orders');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use((req, res, next) => {
  res.locals.currentPath = req.path;
  next();
});

app.get('/', (req, res) => {
  res.redirect('/orders');
});

app.get('/analysis', (req, res) => {
  res.render('analysis', { title: 'System Design Analysis' });
});

app.use('/orders', orderRoutes);

app.use((req, res) => {
  res.status(404).render('error', {
    title: 'Page Not Found',
    message: 'The requested page could not be found.'
  });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render('error', {
    title: 'Server Error',
    message: 'Something went wrong while processing your request.'
  });
});

app.listen(PORT, () => {
  console.log(`Coffee Order Manager running at http://localhost:${PORT}`);
});
