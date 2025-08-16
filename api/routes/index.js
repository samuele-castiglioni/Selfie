// index.js (routes.js)

const express = require('express');
const router = express.Router();
const loginController = require('../controllers/loginController');
const registerController = require('../controllers/registerController');

const webpush = require('../config/webpush');

// get home 
router.get('/', async (req, res, next) => {
  res.render('index', { title: 'Express' });
});

router.post('/login', loginController.loginUse); // for login

router.post('/register', registerController.registerUser); // for registration

module.exports = router;

webpush()