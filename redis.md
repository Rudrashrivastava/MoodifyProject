REDIS:
number of req x no. of users =operation on MongoDB
read=20,000-50,000

write=5000-15,000

why not we use REDIS as primary database

costly=>use krta h RAM and Ram is costly,
Why RAM use by Redis?
Ram has read,write speed Faster...

query=> query nhi krskte such as findOne,find like mongoose,
why query not used by redis?
store data in key:value  aur value string type me hoti hai

HoriZontal Scaling?
standing the multiple server


host= redis-18867.c264.ap-south-1-1.ec2.cloud.redislabs.com
port :18867

password=gFb49Q8ffGDbfPcWZnLY27qmHp6QWg9a

npm i ioredis