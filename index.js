
const path=require('path');

//1. Write a function that logs the current file path and directory. (0.5 Grade)

function logFile(){
    let file=__filename;
    console.log("file path is : "+file);
    console.log(path.dirname(file));
    
}
logFile();

//2. Write a function that takes a file path and returns its file name. (0.5 Grade)
 function getFileName(filePath){
    return path.basename(filePath);
    }

const fileName = getFileName("/user/files/report.pdf");
console.log("File name is : "+fileName);

//3. Write a function that builds a path from an object (0.5 Grade)

function buildPath({dir , name , ext}){
    return path.join(dir , name + ext);

}

const builtPath = buildPath({dir:"/folder" , name:"app" , ext:".js"});
console.log("Built path is : "+builtPath);


//4. Write a function that returns the file extension from a given file path. (0.5 Grade)

function getExt(filePath){
    return path.extname(filePath);
}

const extension= getExt("/docs/readme.md");

console.log("File extension is : "+extension);


//Write a function that parses a given path and returns its name and ext. (0.5 Grade)



function parsePath(filePath){
    let parsePath=path.parse(filePath);
    return {name:parsePath.name , ext:parsePath.ext};
}

const parsed= parsePath("/home/app/main.js");
console.log("parsed path is : " + JSON.stringify(parsed));



//6. Write a function that checks whether a given path is absolute. (0.5 Grade)

function isAbsolute(filePath){
    return path.isAbsolute(filePath);
}

const isAbsolutePath = isAbsolute("/home/user/file.txt");
console.log("is absolute path:" + isAbsolutePath);


//7. Write a function that joins multiple segments (0.5 Grade)

function joinSegments(...segments){
    return path.join(...segments);
}

const joinedPath= joinSegments("src","components", "App.js");
console.log("Joined path is : "+joinedPath);

//8. Write a function that resolves a relative path to an absolute one. (0.5 Grade)

function resolvePath(...segments){
    return path.resolve(...segments);
}

const resolvedPath=resolvePath("./index.js");
console.log("Resolved path is : "+resolvedPath);




//9. Write a function that joins two paths. (0.5 Grade)
function JoinTwoPaths(path1,path2){
    return path.join(path1,path2);
}

const joinedTwoPaths=JoinTwoPaths("/folder1", "/folder2/file.txt");
console.log("joined two paths is : "+joinedTwoPaths);
