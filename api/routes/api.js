const express = require('express');
const usersRouter = require('./users');
const router = express.Router();

router.use('/users', usersRouter);

//TODO: move to dedicated router and use it here
// router.post('/login', loginController.loginUse); // for login

// router.post('/register', registerController.registerUser); // for registration

module.exports = router;