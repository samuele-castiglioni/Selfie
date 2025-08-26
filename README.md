# SELFIE
project for the Web Technologies course at Unibo 24/25

api folder contains backed through express
client folder contains frontend through React

## Run

### Run locally
1. If the client code has been changed since last build, build the client side (see next section)
2. In /api 
`npm start`
3. on your browser
http://localhost:8000 

### Build client side
1. In /client 
`npm run build`
2. remove contents of /api/views 
3. Copy contents of /client/build into /api/views 

### Send code to DISI computer
1. `tar -czvf Progetto_TW.tar.gz Progetto_TW`
2. `scp Progetto_TW.tar.gz your.name@computer_name.cs.unibo.it:/home/web/site242509/html`
3. `tar -xvf Progetto_TW.tar.gz`

## Mongo and dockers

### Docker.io for local mongo
1. create docker
`sudo docker run -d -p 27017:27017 --name mongodb mongo:6.0`
2. verify if running
`mongosh`
3. set const mongoDB to local: in app.js -> comment //TODO fix
4. Run node from
`node bin/www`

### Uni gocker 
1. ssh to your uni account
`ssh your.name@computer_name.cs.unibo.it`
2. ssh to gocker
`ssh gocker.cs.unibo.it`
optional:
- help 
`help`
- start node (first time only)
`start node-17 your.name index.js`
- check if running on
`http://site242509.tw.cs.unibo.it/`
- connect to mongo //???
`mongosh site...`
- enter password
`ig0Zei9X`

## Authors
- Samuele Castiglioni
- Mauro ?
- Antonio ?
