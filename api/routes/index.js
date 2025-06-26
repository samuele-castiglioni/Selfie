// routes.js

const express = require('express');
const router = express.Router();
const loginController = require('../controllers/loginController');

/* GET home page. */
router.get('/', (req, res, next) => {
  res.render('index', { title: 'Express' });
});

router.get('/login', loginController.loginUse);

module.exports = router;
