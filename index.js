// const path = require("node:path")
// console.log()

// const { EventEmitter } = require("node:events")
// const event = new EventEmitter()

// const sayHi = (data) => {
//     console.log({ data })
// }

// event.on("sayHi" , sayHi)
// event.on("removeListener", (event, listener) => {
//     console.log(`listener is removed`)

// })

// event.emit("sayHi",{name:"ahmed", age:34 , status: "active"})
// event.emit("sayHi",{name:"ahmed", age:34 , status: "active"})
// event.off("sayHi", sayHi)

// const { emit } = require("node:cluster")
// const { EventEmitter } = require("node:events")
// const event = new EventEmitter()
// const sayHelloMethod = (data) => {
//     console.log({data})
// }

// event.on("sayHello" , sayHelloMethod)

// event.emit("sayHello", {name : " ahmed " , age :"22" , love : " mennna"})

// 12. Create an event emitter that listens for a "start" event and logs a welcome message.(0.5 Grade)
// • Output Example: Welcome event triggered!

// const { EventEmitter } = require("node:events")
// const event = new EventEmitter()

// let users = []

// event.on("sendEmail", email => {
//      setTimeout(() => {
//             console.log(`email sent to ${email}`)
//         }, 3000)
// })

// function addUser(email , password) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             users.push(email, password)
//             resolve()
//         }, 3000)
//     })
// }

//  async function sign(email, password) {
//     await addUser(email, password)
//      event.emit("sendEmail" , email)
//      console.log({ users })

// }
// sign('ahmed@gmail.com' , "126")

// const path = require("node:path")
// const fs = require("node:fs")
// const { error } = require("node:console")
// const filePath = path.resolve('./data.txt')

// try {
//     const data = fs.readFileSync(filePath, "utf-8")
// console.log(data)
//   console.log("MALISH")

// } catch (error) {
//     console.log(error)

// }

// 11111
// const path = require("node:path")
// function logPath() {
//     console.log({ feil :  __filename})
//     console.log({ directory: __dirname })}
// logPath()

///////////////////////////////////////////////////////////////////

// 2222
// const path = require("node:path")
// function getFileName(filePath) {
//     const fileName = path.basename(filePath)
//     return fileName
// }
// console.log(getFileName("/user/files/report.pdf"))
////////////////////////////////////////////////////////////////////////
// 33333
// const path = require("node:path")

// function buildPath(data) {
//     return path.format(data)
// }
// console.log(buildPath({  dir: "/folder",name: "app",  ext: ".js"}))
//////////////////////////////////////////////////////////////////////////////////////

// 4444

// const path = require("node:path")
// function cutExtensionFile(filePath) {
//     return path.extname(filePath)
// }
// console.log(cutExtensionFile("/docs/readme.md"))

////////////////////////////////////////////////////////////////////////////

// 5555
// const path = require("path")

// function parseFile(filePath) {
//     let fullPath = path.parse(filePath)
//     // console.log(fullPath)

//     return {
//     Name: fullPath.name,
//     Ext: fullPath.ext,
//   }
// }

// console.log(parseFile("/home/app/main.js"))

///////////////////////////////////////////////////////////////////

// 66666
// const path = require("path")

// function checkstatusPath(filePath) {
//     return path.isAbsolute(filePath)
// }

// console.log(checkstatusPath("/home/user/file.txt"))

//////////////////////////////////////////////////////////////////////
// 7777777777
// const path = require("path")

// function completePath() {
//   let result = path.join("src", "components", "App.js")
//   // console.log(path.sep)
//   console.log(result)
// }
// completePath()
////////////////////////////////////////////////////////////////////////////
// 8888
// const path = require("path")

// function convertToAbsolute() {
//     let result = path.resolve("./index.js")
//     console.log(result)
// }
// convertToAbsolute()
///////////////////////////////////////////////////////////////////////////
// 99999999999
// const path = require("path")

// function joinTwoPathes(path1, path2) {
//  return path.join(path1, path2)
// }
// console.log(joinTwoPathes("/folder1", "folder2/file.txt"))
///////////////////////////////////////////////////////////////////////
// 10
// const fs = require("fs")
// const path = require("node:path")

// function deleteFile(filePath) {
//   fs.unlink(filePath,(err)=> {
//     if (err) {
//       console.log("Error")
//     } else {
//       console.log("The file.txt is deleted.")
//     }
//   })
// }
// deleteFile(path.resolve("./data.txt"))

//////////////////////////////////////////////////////////////
// 11
// const fs = require("fs")
// function createFolder() {
//     fs.mkdirSync("./data")
//     console.log("Success")
// }
// createFolder()
////////////////////////////////////////////////////////////////////
//12
// const { EventEmitter } = require("node:events")
// const event = new EventEmitter()

// event.on("start" , (message) => {
//     console.log({message})})

// event.emit("start", "Welcome event triggered!")
/////////////////////////////////////////////////////////////////////

// 13

// const { EventEmitter } = require("node:events")
// const event = new EventEmitter()

// event.on("login" , (username) => {
//     console.log(`User logged in: ${username}`)})

// event.emit("login", "Ahmed")

///////////////////////////////////////////////////////////////////////// 13
// 14
// const fs = require("node:fs")

// function readFile() {
//     const data = fs.readFileSync("./data.txt", "utf8")
//     console.log(data)
// }

// readFile()
////////////////////////////////////////////////////////
// 15
// const fs = require("fs")

// function writeInFile() {
//     fs.writeFile("./async.txt", "Async save", (err)=> {
//         if (err) {
//             console.log("Error")
//         } else {
//             console.log("Done")
//         }
//     })
// }
// writeInFile()
//////////////////////////////////////////////////////////////////
// 16
// const fs = require("fs")
// function checkFolderExistence() {
//   const result = fs.existsSync("./data.txt")

//   console.log(result)
// }
// checkFolderExistence()

/////////////////////////////////////////////////
// 17
// const os = require("os")

// function getInfoAboutOS() {
//     console.log({ Platform: os.platform(), Arch: os.arch()
//     })
// }
// getInfoAboutOS()
///////////////////////////////////////////////////////////////
// 18
// const fs = require("fs")
// function readfileChuncs() {
//     const stream = fs.createReadStream("./big.txt", "utf8")

//     stream.on("data", chunk=> {
//         console.log(chunk)
//     })
// }
// readfileChuncs()
/////////////////////////////////////////////////////////////////////////
// 19
// const fs = require("fs")

// function convertSrctoDest() {

//     const readStream = fs.createReadStream("./source.txt")
//     const writeStream = fs.createWriteStream("./dest.txt")

//     readStream.pipe(writeStream)

//     writeStream.on("finish", function () {
//         console.log("File copied using streams")
//     })

// }

// convertSrctoDest()
////////////////////////////////////////////////////////////////////////////////
// 20 ✖️
// const fs = require("fs")
// const zlib = require("zlib")
// const { pipeline } = require("stream")
// function compressFile() {
//     const readStream = fs.createReadStream("./data.txt")
//     const writeStream = fs.createWriteStream("./data.txt.gz")
//     pipeline(
//         readStream,
//         zlib.createGzip(),
//         writeStream,
//         function (err) {
//             if (err) {
//                 console.log("Error")
//             } else {
//                 console.log("File compressed")
//             }

//         }
//     )

// }
// compressFile()

// ==============================================================================================
// part two

// const http = require("node:http")
// const fs = require("fs")

// let port = 3000

// const httpServer = http.createServer((req, res) => {

//     const { url, method } = req

//     console.log({ url, method })
// /////////////////////////////////////
// // 1
// if (url == "/user" && method == "POST") {
//   let body = ""

//   req.on("data", (chunk) => {
//     body += chunk
//   })

//   req.on("end", () => {
//     let users = JSON.parse(fs.readFileSync("users.json", "utf8"))

//     let newUser = JSON.parse(body)

//     let email = users.find((user) => user.email == newUser.email)

//     if (email) {
//       res.writeHead(200, { "Content-Type": "application/json" })

//       res.end(
//         JSON.stringify({
//           message: "Email already exists.",
//         }),
//       )
//     } else {
//       newUser.id = users.length + 1

//       users.push(newUser)

//       fs.writeFileSync("users.json", JSON.stringify(users, null, 2))

//       res.writeHead(200, { "Content-Type": "application/json" })

//       res.end(
//         JSON.stringify({
//           message: "User added successfully.",
//         }),
//       )
//     }
//   })
//     }
//     //////////////////////////////////////////////
// // 2
// else if (url.startsWith("/user/") && method == "PATCH") {
//   let body = ""

//   req.on("data", (chunk) => {
//     body += chunk
//   })

//   req.on("end", () => {
//     let users = JSON.parse(fs.readFileSync("users.json", "utf8"))

//     let id = Number(url.split("/")[2])

//     let user = users.find((user) => user.id == id)

//     if (!user) {
//       res.writeHead(404, { "Content-Type": "application/json" })

//       res.end(
//         JSON.stringify({
//           message: "User ID not found.",
//         }),
//       )

//       return
//     }

//     let data = JSON.parse(body)

//     if (data.name) user.name = data.name
//     if (data.age) user.age = data.age
//     if (data.email) user.email = data.email

//     fs.writeFileSync("users.json", JSON.stringify(users, null, 2))

//     res.writeHead(200, { "Content-Type": "application/json" })

//     res.end(
//       JSON.stringify({
//         message: "User updated successfully.",
//       }),
//     )
//   })
// }
// ///////////////////////////////////////////////
// // 3
// else if (url.startsWith("/user/") && method == "DELETE") {
//   let users = JSON.parse(fs.readFileSync("users.json", "utf8"))

//   let id = Number(url.split("/")[2])

//   let user = users.find((user) => user.id == id)

//   if (!user) {
//     res.writeHead(404, { "Content-Type": "application/json" })

//     res.end(
//       JSON.stringify({
//         message: "User ID not found.",
//       }),
//     )
//   } else {
//     users = users.filter((user) => user.id != id)

//     fs.writeFileSync("users.json", JSON.stringify(users, null, 2))

//     res.writeHead(200, { "Content-Type": "application/json" })

//     res.end(
//       JSON.stringify({
//         message: "User deleted successfully.",
//       }),
//     )
//   }
// }
// ///////////////////////////////////////////////////
// // 4
// else if (url == "/user" && method == "GET") {
//   let users = fs.readFileSync("users.json", "utf8")

//   res.writeHead(200, { "Content-Type": "application/json" })

//   res.end(users)
// }
// /////////////////////////////////////////////////////
// // 5
// else if (url.startsWith("/user/") && method == "GET") {
//   let users = JSON.parse(fs.readFileSync("users.json", "utf8"))

//   let id = Number(url.split("/")[2])

//   let user = users.find((user) => user.id == id)

//   res.writeHead(200, { "Content-Type": "application/json" })

//   if (!user) {
//     res.end(
//       JSON.stringify({
//         message: "User not found.",
//       }),
//     )
//   } else {
//     res.end(JSON.stringify(user))
//   }
// }

// })

// function listen(port) {
//     httpServer.listen(port, () => {
//         console.log(`Server is running on port ${port}`)
//     })
// }

// listen(port)


