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
4. set const mongoDB to local 
in app.js -> comment //TODO improve

### Run project locally
1. build the client if it has been changed
2. In api/ 
`node index.js`
3. launch mongodb
4. on your browser
`http://localhost:8000` 

## Network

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
10. `tar -xvf Progetto_TW.tar.gz`

### Connect to mongo on DISI server
1. connect to a university computer
2. connect to gocker
`ssh samuele.castiglioni@gocker`
3. connect to mongo 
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
1. ssh to your uni account
`ssh your.name@computer_name.cs.unibo.it`
2. connect to mongo on disi server
3. if an old version is running, stop it with
`stop site site242509`
4. start site with node
`start node-22 site242509 index.js`

## Authors
- Samuele Castiglioni
- Mauro Vergnani
- Antonio ?
