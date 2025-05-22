const express = require('express');
const router = express.Router();
const eventController = require('../controllers/eventController');

/* GET users listing. */
router.get('/', (req, res, next) => {
  res.send('@Everyone');
});

router.get('/:userID', (req, res, next) => {
  res.send('Contacted user ' + req.params.userID);
});

router.get('/:userID/events/', eventController.user_event_list);

router.get('/:userID/events/:eventID', eventController.event);

module.exports = router;
