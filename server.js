const express = require('express');
const bodyParser = require('body-parser');
const session = require('express-session');

const app = express();
const router = express.Router();
const port = process.env.PORT || 3000;

// --- 1. Application-level Middleware ---
app.use((req, res, next) => {
  console.log('Application Time:', Date.now());
  next();
});

// --- 2. Third-party & Built-in Middleware ---
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(
  session({
    secret: 'some secrets',
    resave: false,
    saveUninitialized: true,
  })
);

// --- 3. Router-level Middleware ---
router.use((req, res, next) => {
  console.log('Router Time:', Date.now());
  next();
});

// --- 4. Định nghĩa các Routes ---
router.get('/home', (req, res) => {
  res.send('Hello World, This is home router');
});

router.get('/profile', (req, res) => {
  res.send('Hello World, This is profile router');
});

router.get('/login', (req, res) => {
  // Demo lưu session khi login
  req.session.user = 'Shahid';
  res.send('Hello World, This is login router (Session created)');
});

router.get('/logout', (req, res) => {
  // Demo hủy session khi logout
  req.session.destroy();
  res.send('Hello World, This is logout router (Session destroyed)');
});

// Gắn router vào app
app.use('/', router);

// --- 5. Error-handling Middleware ---
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
});

// Khởi động server
app.listen(port, () => {
  console.log(`Web Server is listening at port ${port}`);
});
