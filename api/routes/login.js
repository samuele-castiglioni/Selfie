var express = require('express');
var router = express.Router();

router.get('/', function(req, res, next) {
    res.send('Login is live');
});

module.exports = router;
