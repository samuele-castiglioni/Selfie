const createError = require('http-errors');
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const bodyParser = require('body-parser');
const logger = require('morgan');
const cors = require('cors');
const mongoose = require('mongoose');

const viewPath = path.join(__dirname,'/views/');

const webpush = require('./config/webpush');
const apiRouter = require('./routes/api');

const app = express();

app.use(bodyParser.json());

// view engine setup
app.use(express.static(viewPath))
app.set('views', viewPath);
//app.set('view engine', 'jade');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

const corsOptions = {
  origin: 'http://localhost:8000',  
  //origin: 'https://site242509.tw.cs.unibo.it:8000',  
}

app.use(cors(corsOptions));

require('dotenv').config(); //[PER IL DISI] aggiungi { path: '/webapp/.env' } dentro a config()

mongoose.set('strictQuery', false);

// TODO improve how to connect
/*
const mongoDB = 'mongodb://site242509:ig0Zei9X@mongo_site242509:27017/admin'; // uni network
//const mongoDB = 'mongodb://localhost:27017/local_database' // local

async function connectDB() {
  try {
    await mongoose.connect(mongoDB);
    console.log('Connected to MongoDB.'); 
  } catch (err) {
    console.error('Error connecting to MongoDB:', err); 
  }
}

connectDB();
*/
app.use('/api/', apiRouter);

/*
//[SETUP PER SERVER DISI] !!!!!CAMBIARE PORTA DEL SERVER DA 3000 A 8000!!!!!!!!!!!!!!!

global.rootDir = __dirname;

app.use('/js',express.static(global.rootDir + '/public/js'));
app.use('/css',express.static(global.rootDir + '/public/css'));
app.use('/fonts',express.static(global.rootDir + '/public/fonts'));
app.use('/img',express.static(global.rootDir + '/public/img'));
*/
app.get('*',async function (req,res){
  // res.sendFile(path.join(__dirname, '/views', 'index.html')); 
  res.sendFile(path.join(__dirname, '/views', 'index.html')); 
});

webpush();
/*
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
*/
app.listen(8000);

module.exports = app;
