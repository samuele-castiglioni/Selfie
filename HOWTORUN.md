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
3. use
`mongosh`
4. in app.js, set const mongoDB to local 

### Run project locally
1. change the variables under SWITCH in 
    - api/config.env
    - api/index.js
    - client/src/index.tsx
2. build the client if it has been changed
3. In api/ 
`node index.js`
4. launch mongodb
6. on your browser
`http://localhost:8000` 

## Connect to Uni network

### Send code to DISI computer
1. connect to DISI computer
`ssh your.name@computer_name.cs.unibo.it`
2. `cd /home/web/site242509/html`
3. delete project from DISI computer
`ls | grep -xvF demo_prof | xargs rm -rf --` 
4. build the client (if it has been changed)
5. delete server.tar.gz on local
6. in api/
`tar -czvf ~/server.tar.gz *`
7. `scp server.tar.gz your.name@computer_name.cs.unibo.it:/home/web/site242509/html`
8. `tar -xzvf server.tar.gz`
9. change permissions so others can delete and upgrade the project 
`chmod -R 777 *`

### Run site on DISI Server
1. change the variables under SWITCH in 
    - api/config.env
    - api/index.js
    - client/src/index.tsx
2. build the client if it has been changed
3. send code to DISI computer
4. ssh to your uni account
`ssh your.name@computer_name.cs.unibo.it`
5. connect to gocker
`ssh your.name@gocker.cs.unibo.it`
  password: your university password
6. if an old version is running, stop it with
`stop site site242509`
7. start site with node
`start node-22 site242509 index.js`
8. running on:
`https://site242509.tw.cs.unibo.it/`

optional:
- gocker help
`help`
`help [command]`
- gocker logs
`logs site242509`
logs site242509
`/home/web/site242509/log/`
- mongosh:
`mongosh site242509`
password: 'ig0Zei9X'

## Authors
- Samuele Castiglioni: user page, user access (login/registration), deployment on DISI server
- Mauro Vergnani: setting up, calendar, deployment on DISI server
- Antonio ?: notes, notifications
