# SELFIE
project for the Web Technologies course at Unibo 24/25

api folder contains backed through React express
client folder contains frontend through React 

## run
1. start backed
`node api.js`
2. start frontend
`npm start` 

## Network

## send code to DISI computer
`tar -czvf Progetto_TW.tar.gz Progetto_TW`
`scp Progetto_TW.tar.gz your.name@computer_name.cs.unibo.it:/home/web/site242509/html`
`tar -xvf Progetto_TW.tar.gz`

## docker.io for local mongo 
create docker
`sudo docker run -d -p 27017:27017 --name mongodb mongo:6.0`
start
`sudo docker start mongodb`
verify if running
`mongosh`
set const mongoDB to local (work in progress)
`?` in app.js -> comment
run node from
`node bin/www`

## uni gocker ???
ssh to your uni account
ssh your.name@computer_name.cs.unibo.it
ssh to gocker
`ssh gocker.cs.unibo.it`
start node
`start node-17 your.name index.js`
help 
`help`
