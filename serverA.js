const {createAdapter } = require("@socket.io/redis-adapter")
const {createClient } = require("redis")
const {Server } = require("socket.io")

const io = new Server(3001 , {cors : {origin : "*"}})

const pub = createClient({url : "redis://localhost:6379"}); 
const sub = pub.duplicate() ; 

Promise.all([pub.connect() , sub.connect()]).then(() => {
    io.adapter(createAdapter(pub, sub )) ; 
    console.log("ServerA ready with redis adapter")
    setInterval(() =>{
        const msg = "Hii from server A " + new Date() ; 
        io.emit("newMessage" , "hi from server A " + new Date())
        console.log("sent : ", msg)
    }, 3000)
})