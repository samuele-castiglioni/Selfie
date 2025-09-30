const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const eventController = require('../controllers/eventController');
const pomodoroController = require('../controllers/pomodoroController')
const noteController = require('../controllers/noteController');
const subscriptionController = require('../controllers/subscriptionController');
const authMiddleware = require('../middleware/AuthMiddleware');

/* GET users listing. */
router.get('/', userController.userList);

router.post('/', userController.userPOST);

router.get('/:userID', authMiddleware, userController.userGET); 

router.put('/:userID', userController.userPUT);

router.delete('/:userID', userController.userDELETE);

router.get('/:userID/events', eventController.userEventList);

router.post('/:userID/events', eventController.eventPOST);

router.get('/:userID/events/:eventID', eventController.eventGET);

router.put('/:userID/events/:eventID', eventController.eventPUT);

router.delete('/:userID/events/:eventID', eventController.eventDELETE);

router.get('/:userID/pomodoros', pomodoroController.GETpomodori);

router.post('/:userID/pomodoros', pomodoroController.pomodoroPOST);

router.put('/:userID/pomodoros/:pomID', pomodoroController.pomodoroPUT);

router.delete('/:userID/pomodoros/:pomID', pomodoroController.pomodoroDELETE);

router.post('/:userID/addskippedpomodoro', pomodoroController.addSkipped);

router.get('/:userID/notes', noteController.userNoteList);

router.post('/:userID/notes', noteController.notePOST);

router.get('/:userID/notes/:noteID', noteController.noteGET);

router.put('/:userID/notes/:noteID', noteController.notePUT);

router.delete('/:userID/notes/:noteID', noteController.noteDELETE);

router.get('/:userID/notes/categories', noteController.categoriesGET);

router.post('/:userID/subscription', subscriptionController.subscriptionPOST);

// TIME MACHINE

router.post('/:userID/time', userController.userTimePOST);

router.get('/:userID/time', userController.userTimeGET);

router.put('/:userID/time', userController.userTimePUT);

module.exports = router;
