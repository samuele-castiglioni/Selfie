const createError = require('http-errors');
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');
const cors = require('cors');
const mongoose = require('mongoose');

const indexRouter = require('./routes/index');
const usersRouter = require('./routes/users');

const app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'jade');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

const corsOptions = {
  origin: 'http://localhost:3000',  
}

app.use(cors(corsOptions));
/*
mongoose.set('strictQuery', false);
// const mongoDB = 'mongodb://site242509:mongo_site242509@ig0Zei9X:27017/admin'; // uni network
const mongoDB = 'mongodb://127.0.0.1:27017/local_database'; // this syntax is preferred to go straight to connect directly to IPv4 that is considered faster
//mongodb://localhost:127.0.0.1/local_database'; // local // TODO delete

connectDB().catch((err) => console.log(err));*/

app.use('/', indexRouter);
app.use('/users', usersRouter);

// catch 404 and forward to error handler
app.use((req, res, next) => {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

/*
async function connectDB(){
  await mongoose.connect(mongoDB);  
}*/


module.exports = app;
