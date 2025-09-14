const express = require('express');
const usersRouter = require('./users');
const router = express.Router();
const loginController = require('../controllers/loginController');
const registerController = require('../controllers/registerController');

router.use('/users', usersRouter);

router.post('/login', loginController.loginUser); 
router.post('/registration', registerController.registerUser); 

router.get('/', (req, res) => {
  res.send('API endpoint reached!');
});

module.exports = router;
