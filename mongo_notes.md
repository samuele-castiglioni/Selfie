# send code to uni computer
tar -czvf Progetto_TW.tar.gz Progetto_TW
scp Progetto_TW.tar.gz samuele.castiglioni@annina.cs.unibo.it:/home/web/site242509/html

# docker.io for local mongo 
> create docker
sudo docker run -d -p 27017:27017 --name mongodb mongo:6.0
> start
sudo docker start mongodb
> verify if running
mongosh
