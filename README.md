# SELFIE
project for the Web Technologies course at Unibo 24/25

api folder contains backed through express
client folder contains frontend through React

## Local

### Build client 
1. In client 
`npm run build`
2. `rm -rf api/views/*`
3. `cp -r client/build/* api/views/`

### Run project locally
1. build the client if it has been changed
2. In api 
`npm start`
3. on your browser
`http://localhost:8000` 

### docker.io for local mongo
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

## Network

### Send code to DISI computer
1. Delete the project from DISI computer
2. `ssh your.name@computer_name.cs.unibo.it`
3. `cd /home/web/site242509/html`
4. delete everything (except /demo_prof)
`ls | grep -xvF demo_prof | xargs rm -rf --` 
5. build the client (if it has been changed)
6. delete server.tar.gz locally
7. in /api
8. `tar -czvf server.tar.gz Progetto_TW`
9. `scp server.tar.gz your.name@computer_name.cs.unibo.it:/home/web/site242509/html`
10. `tar -xvf Progetto_TW.tar.gz`

### Run site on DISI Server
1. ssh to your uni account
`ssh your.name@computer_name.cs.unibo.it`
2. ssh to gocker
`ssh your.name@gocker`
3. if an old version is running, stop it
`stop site site242509`
4. start site with node
`start node-22 site242509 index.js`

optional:
- help
`help`
- verify
`https://site242509.tw.cs.unibo.it/`
- connect to mongo //???
`mongosh site...`
- enter password
`ig0Zei9X`

## Authors
- Samuele Castiglioni
- Mauro Vergnani
- Antonio ?
