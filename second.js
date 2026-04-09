
//10 Write a function that deletes a file asynchronously. (0.5 Grade)

const fs=require('fs');
const fsPromises=require("fs/promises");

function deleteFileAsync(file){
    fs.unlink(file,(error)=>
    {
        if(error){
            console.log(error);
            return;
        }
        console.log("file deleted successfully");
    })
}
deleteFileAsync("file.txt");


//11. Write a function that creates a folder synchronously. (1 Grade)
function CreateFolderSync(folder){
    try{
        fs.mkdirSync(folder);
        console.log("folder created successfully");
    }
    catch(error){
        console.log(error);
    }
}
CreateFolderSync("MyFolder");

//12. Create an event emitter that listens for a "start" event and logs a welcome message. (0.5 Grade)
import EventEmitter from "events";

const emitter = new EventEmitter();
emitter.on("start",()=>
{
    console.log("Welcome to the event emitter!");
})
emitter.emit("start");

//13. Emit a custom "login" event with a username parameter. (0.5 Grade)
emitter.on("login",(username)=>{
    console.log(`User ${username} has logged in.`);
})
emitter.emit("login","jana");

//14. Read a file synchronously and log its contents. (1 Grade)
function readFileSync(file){
    try{
        const data=fs.readFileSync(file,'utf8');
        console.log(`file content is: ${data}`);
    }
    catch(error){
        console.log(error);
    }
}
readFileSync("myfile.txt");

//15. Write asynchronously to a file. (1 Grade)
async function writeFileAsync(file,data){
    try{
        await fsPromises.writeFile(file,data);
        console.log("file written successfully");
    }
    catch(error){
        console.log(error);
    }
}
writeFileAsync("async.txt"," Async Save");


//16. Check if a directory exists. (0.5 Grade)
console.log(fs.existsSync("MyFolder"));


//17. Write a function that returns the OS platform and CPU architecture. (0.5 Grade)
import os from "os";
console.log(`OS platform: ${os.platform()}`);
console.log(`CPU architecture: ${os.arch()}`);