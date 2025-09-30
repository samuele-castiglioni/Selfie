const createError = require('http-errors');
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const bodyParser = require('body-parser');
const logger = require('morgan');
const cors = require('cors');
const mongoose = require('mongoose');
const userIdRouter = require('./routes/users');

// TODO
// delete alternative at deployment

// SWITCH
require('dotenv').config({ path: '/home/samuele/Projects/Progetto_TW/api/config.env' }); // Sam's local
//require('dotenv').config({path: 'config.env'});
//require('dotenv').config({ path: '/webapp/config.env' })

// TODO delete
console.log('process.env = ', process.env);

const db = require('./config/dbConfig');

const viewPath = path.join(__dirname,'/views/');

const webpush = require('./config/webpush');
const apiRouter = require('./routes/api');

const app = express();

app.use(bodyParser.json());

// view engine setup
app.use(express.static(viewPath))
app.set('views', viewPath);

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

const corsOptions = {
// TODO delete alternative at deployment
// SWITCH 
  origin: 'http://localhost:8000',  
  //origin: 'https://site242509.tw.cs.unibo.it:8000',  
}

app.use(cors());

mongoose.set('strictQuery', false);

app.use('/api', apiRouter);

// TODO delete alternative at deployment
// SWITCH

/*
global.rootDir = __dirname;

app.use('/js',express.static(global.rootDir + '/public/js'));
app.use('/css',express.static(global.rootDir + '/public/css'));
app.use('/fonts',express.static(global.rootDir + '/public/fonts'));
app.use('/img',express.static(global.rootDir + '/public/img'));
*/

// END SWITCH

app.get('*',async function (req,res){
  res.sendFile(path.join(__dirname, '/views', 'index.html')); 
});

webpush();

async function startServer() 
{
  
  // connect to mongo
  await db.connectDB();

  const PORT = process.env.PORT || 8000;
  app.listen(PORT);
}

startServer();

module.exports = app;
