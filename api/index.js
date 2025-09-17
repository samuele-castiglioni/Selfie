const createError = require('http-errors');
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const bodyParser = require('body-parser');
const logger = require('morgan');
const cors = require('cors');
const mongoose = require('mongoose');

// TODO
// delete alternative at deployment
// Sam's local
require('dotenv').config({ path: '/home/samuele/Projects/Progetto_TW/.env' })

// TODO
// delete alternative at deployment
//require('dotenv').config(); //[PER IL DISI] aggiungi { path: '/webapp/.env' } dentro a config()
const db = require('./config/dbConfig');

const viewPath = path.join(__dirname,'/views/');

const webpush = require('./config/webpush');
const apiRouter = require('./routes/api');

const app = express();

app.use(bodyParser.json());

// view engine setup
app.use(express.static(viewPath))
app.set('views', viewPath);
// TODO
// delete?
//app.set('view engine', 'jade');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

const corsOptions = {
// TODO
// delete alternative at deployment
  origin: 'http://localhost:8000',  
  //origin: 'https://site242509.tw.cs.unibo.it:8000',  
}

app.use(cors(corsOptions));

mongoose.set('strictQuery', false);

app.use('/api/', apiRouter);

// TODO
// delete
/*
//[SETUP PER SERVER DISI] !!!!!CAMBIARE PORTA DEL SERVER DA 3000 A 8000!!!!!!!!!!!!!!!

global.rootDir = __dirname;

app.use('/js',express.static(global.rootDir + '/public/js'));
app.use('/css',express.static(global.rootDir + '/public/css'));
app.use('/fonts',express.static(global.rootDir + '/public/fonts'));
app.use('/img',express.static(global.rootDir + '/public/img'));
*/
app.get('*',async function (req,res){
  res.sendFile(path.join(__dirname, '/views', 'index.html')); 
});

webpush();

// TODO
// delete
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

async function startServer() 
{
  // connect to mongo
  await db.connectDB();

  const PORT = process.env.PORT || 8000;
  app.listen(PORT);
}

startServer();

module.exports = app;
