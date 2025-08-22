# SELFIE

project for the Web Technologies course at Unibo 24/25

api folder contains backed through React express
client folder contains frontend through React

## Run
1. start backed
`node api.js`
2. start frontend
`npm start` 

## Network

### Local mongo thru docker.io 
=======
## build client side

1. In the /client directory, run the command `npm run build`
2. Copy the contents of the /client/build directory into the /api/views directory (remove old contents of /api/views first)

## running locally

1. If the client code has been changed since last build, build the client side
2. In the /api directory, run the command `npm start`
3. Connect to http://localhost:8000 on your browser

## Network

## send code to DISI computer

`tar -czvf Progetto_TW.tar.gz Progetto_TW`
`scp Progetto_TW.tar.gz your.name@computer_name.cs.unibo.it:/home/web/site242509/html`
`tar -xvf Progetto_TW.tar.gz`

## docker.io for local mongo

>>>>>>> fbf53b262572250857546accb7b84aa9e48a4392
create docker
`sudo docker run -d -p 27017:27017 --name mongodb mongo:6.0`
start
`sudo docker start mongodb`
verify if running
`mongosh`
set const mongoDB to local: in app.js -> comment //TODO fix
Run node from
`node bin/www`

<<<<<<< HEAD
### Sending code to DISI computer
`tar -czvf Progetto_TW.tar.gz Progetto_TW`
`scp Progetto_TW.tar.gz your.name@computer_name.cs.unibo.it:/home/web/site242509/html`
`tar -xvf Progetto_TW.tar.gz`

### Uni gocker 
=======
## uni gocker ???

>>>>>>> fbf53b262572250857546accb7b84aa9e48a4392
ssh to your uni account
`ssh your.name@computer_name.cs.unibo.it`
ssh to gocker
`ssh gocker.cs.unibo.it`
start node
`start node-17 your.name index.js`
<<<<<<< HEAD
optional:
help 
`help`
verify
`http://site242509.tw.cs.unibo.it/`
connect to mongo //???
`mongosh site...`
enter password
`ig0Zei9X`

## Authors
- Samuele Castiglioni
- Mauro ?
- Antonio ?
