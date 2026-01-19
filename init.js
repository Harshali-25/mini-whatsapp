const mongoose = require('mongoose');
const Chat= require("./models/chat.js");


main()
.then(()=>{
    console.log("connection successful");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/fakewhatsapp');

}

let allChats= [
    {
        from: "neha",
        to: "ruta",
        msg: "hello",
        created_at: new Date(),
    },
    {
        from: "rama",
        to: "aarya",
        msg: "happy birthday dear",
        created_at: new Date(),
    },
    {
        from: "jiya",
        to: "anuu",
        msg: "can you please share your todays notes?",
        created_at: new Date(),
    },
    {
        from: "rashee",
        to: "simaran",
        msg: "buy me a kinderjoy",
        created_at: new Date(),
    },
    {
        from: "rajendra",
        to: "sheela",
        msg: "can you prepare a lunchbox?",
        created_at: new Date(),
    },
];

Chat.insertMany(allChats);