const dayjs = require('dayjs');
const utc = require('dayjs/plugin/utc');
const Pomodoro = require('../models/pomodoro');
const User = require('../models/user');

dayjs.extend(utc);

exports.GETpomodori = async (req, res, next) => {
    console.log('requested all pomodori of user ' + req.params.userID);
    const pomsD = await Pomodoro.find({user: req.params.userID});
    const poms = pomsD.map((doc) => {
        let pom = doc.toObject();
        pom.id = doc.id;
        return pom;
    });

    console.log(poms);
    res.json(poms.map((p) => {
        p._id = undefined;
        p.__v = undefined;
        p.user = undefined;
        return p;
    }));
}

exports.pomodoroPOST = async (req, res, next) => {
    if (!await User.exists({_id: req.params.userID})) {
        return next(new Error('Nonexistent user'));
    }
    
    const p = {
        scheduled: req.body.scheduled,
        cycles: req.body.cycles,
        studyTime: req.body.studyTime,
        restTime: req.body.restTime,
        user: req.params.userID
    }
    try {
        const pom = new Pomodoro(p);
        await pom.save();
        console.log(`created pomodoro with id ${pom.id}`);
        res.json(pom.id);
    } catch (err) {
        res.status(400);
    }
}

exports.pomodoroPUT = async (req, res, next) => {
    const pom = await Pomodoro.findById(req.params.pomID);
    if (pom === null) {
        return next(new Error('Nonexistent pomodoro'));
    }
    if (pom.user.toString() !== req.params.userID) {
        return next(new Error('Mismatching user and pomodoro'));
    }
    const p = {
        scheduled: req.body.scheduled,
        cycles: req.body.cycles,
        studyTime: req.body.studyTime,
        restTime: req.body.restTime,
        user: req.params.userID
    }
    console.log(p);
    try {
        pom.set(p);
        await pom.save();
        res.json(pom.id);
    } catch (err) {
        res.status(400);
    }
}

exports.pomodoroDELETE = async (req, res, next) => {
    const pom = await Pomodoro.findById(req.params.pomID);
    if (pom === null) return next(new Error('Nonexistent pomodoro'));
    if (pom.user.toString() !== req.params.userID) return next(new Error('Mismatching user and pomodoro'));
    try {
        await Pomodoro.findByIdAndDelete(pom._id);
        res.status(200);
    } catch (err){
        res.status(400);
    }
}

exports.addSkipped = async (req, res, next) => {
    const skipped = req.body.skipped;
    const dateStr = req.body.date;
    const studyTime = req.body.studyTime;
    const restTime = req.body.restTime;

    if (!skipped || !dateStr || !studyTime || !restTime) {
        res.status(400);
        return;
    }

    
    const toReplace = await Pomodoro.findOne({user: req.params.userID, studyTime: studyTime, restTime: restTime, 
        scheduled: { $gt: dateStr}
    });
    
    if (!toReplace) {
        const date = dayjs(dateStr).add(1, 'day');
        if (!await User.exists({_id: req.params.userID})) {
            return next(new Error('Nonexistent user'));
        }
        const p = {
            scheduled: date.utc().toISOString(),
            cycles: req.body.skipped,
            studyTime: req.body.studyTime,
            restTime: req.body.restTime,
            user: req.params.userID
        }
        try {
            const pom = new Pomodoro(p);
            await pom.save();
            console.log(`created pomodoro with id ${pom.id}`);
            res.json(pom.id);
            return;
        } catch (err) {
            res.status(400);
        }
    }

    const cycles = toReplace.toObject().cycles;

    toReplace.set({cycles: cycles + skipped});
    await toReplace.save();
    res.status(200);
}