const {Server, Socket} = require("socket.io") ; 
const {createClient, SocketTimeoutError } = require("redis") ; 
const {createAdapter} = require("@socket.io/redis-adapter")

const io = new Server(3002, {cors : {origin : "*"}})

const pub = createClient({url : "redis://localhost:6379" });
const sub = pub.duplicate() ; 

Promise.all([pub.connect() , sub.connect() ]).then(() => {
    io.adapter(createAdapter(pub, sub )); 
    console.log("Server b ready now client can join room ")

    io.on("connection" , (Socket) => {
        console.log("client conected ", Socket.id)
        Socket.on("joinRoom" , (roomName) => {
            Socket.join(roomName) ; 
            console.log(Socket.id , "joined room ", roomName) ; 
        })
       
    })
})

