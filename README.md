# SELFIE
project for the Web Technologies course at Unibo 24/25

api/ contains backed through express
client/ contains frontend through React

## Local

### Build client 
1. In client/ 
`npm run build`
2. `rm -rf api/views/*`
3. `cp -r client/build/* api/views/`

### docker.io for local mongo
1. create docker
`sudo docker run -d -p 27017:27017 --name mongodb mongo:6.0`
2. start
`sudo docker start mongodb`
3. verify if running
`mongosh`
4. in app.js, set const mongoDB to local 

### Run project locally
1. change the variables under // SWITCH to set them for local network 
2. in .env
`MONGODB_URI=mongodb://localhost:27017/`
3. build the client if it has been changed
4. In api/ 
`node index.js`
5. launch mongodb
6. on your browser
`http://localhost:8000` 

## Connect to Uni network

### Send code to DISI computer
1. Delete the project from DISI computer
2. `ssh your.name@computer_name.cs.unibo.it`
3. `cd /home/web/site242509/html`
4. delete everything (except /demo_prof)
`ls | grep -xvF demo_prof | xargs rm -rf --` 
5. build the client (if it has been changed)
6. delete server.tar.gz on local
7. in api/
8. `tar -czvf server.tar.gz Progetto_TW`
9. `scp server.tar.gz your.name@computer_name.cs.unibo.it:/home/web/site242509/html`
10. `tar -xvf server.tar.gz`

### Connect to mongo on DISI server
1. connect to a university computer
2. connect to gocker
`ssh samuele.castiglioni@gocker`
3. connect to mongo // TODO delete
`mongosh site242509`
4. enter password
`ig0Zei9X`

optional:
- help for gocker
`help`
`help [command]`
- verify if running
`https://site242509.tw.cs.unibo.it/`

### Run site on DISI Server
1. change the variables under // SWITCH to set them for the DISI network 
2. in .env
`MONGODB_URI=mongodb://site242509:ig0Zei9X@mongo_site242509:27017/admin`
3. ssh to your uni account
`ssh your.name@computer_name.cs.unibo.it`
4. connect to mongo on disi server
5. if an old version is running, stop it with
`stop site site242509`
6. start site with node
`start node-22 site242509 index.js`

## Authors
- Samuele Castiglioni
- Mauro Vergnani
- Antonio ?
