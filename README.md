# SELFIE

project for the Web Technologies course at Unibo 24/25

api folder contains backed through React express
client folder contains frontend through React

## build client side

1. In the /client directory, run the command `npm run build`
2. Copy the contents of the /client/build directory into the /api/views directory (remove old contents of /api/views first)

## running locally

1. If the client code has been changed since last build, build the client side
2. In the /api directory, run the command `npm start`
3. Connect to http://localhost:8000 on your browser

## Network

## docker.io for local mongo

1. create docker
`sudo docker run -d -p 27017:27017 --name mongodb mongo:6.0`
2. start
`sudo docker start mongodb`
3. verify if running
`mongosh`
4. set const mongoDB to local 
in app.js -> comment //TODO fix
5. Run node from
`node bin/www`

## Sending code to DISI computer

Delete old code from DISI computer
`ssh your.name@computer_name.cs.unibo.it`
`cd /home/web/site242509/html`
`ls | grep -xvF demo_prof | xargs rm -rf --` to delete everything except demo_prof

If the client code has been changed since last updating DISI files, build the client side first
In the api directory run (after deleting old server.tar.gz locally)
`tar -czvf server.tar.gz Progetto_TW`
`scp server.tar.gz your.name@computer_name.cs.unibo.it:/home/web/site242509/html`
`tar -xvf Progetto_TW.tar.gz`

## Running site on DISI Server

ssh to your uni account
`ssh your.name@computer_name.cs.unibo.it`
ssh to gocker
`ssh your.name@gocker`
if an old version is running, stop it
`stop site site242509`
start site with node
`start node-22 site242509 index.js`

optional:
help
`help`
verify
`https://site242509.tw.cs.unibo.it/`
connect to mongo //???
`mongosh site...`
enter password
`ig0Zei9X`

## Authors
- Samuele Castiglioni
- Mauro Vergnani
- Antonio ?
