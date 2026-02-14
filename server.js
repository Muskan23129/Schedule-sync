const express=require("express");
const app=express();
const path=require("path");
const dotenv=require("dotenv");
dotenv.config();
const PORT=process.env.PORT;
const mongodburl=process.env.MONGODB_URL;
const mongodbconnection=require("./config/mongodbconnection");
const cookieparser=require("cookie-parser");
const http=require("http");
const server=http.createServer(app);
const {Server}=require("socket.io");
const loginsiguproute=require("./routes/loginsignuproute");
const dashboardRouter=require("./routes/dashboard");
const adminRouter = require("./routes/admin");
const teacherRouter = require("./routes/teacher");
const io=new Server(server);
io.on("connection",(socket)=>{
  console.log("a nerw user connected",socket.id);
  
})
app.use(cookieparser())
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.set('view engine','ejs');
app.set("views",path.join(__dirname,"views"));
// console.log(path.join(__dirname,"views"));
app.use("/",loginsiguproute);
app.use("/dashboard",dashboardRouter);
app.use("/dashboard/admin",adminRouter);
app.use("/dashboard/teacher",teacherRouter);
mongodbconnection(mongodburl);
server.listen(PORT,(err)=>{
  console.log(`server is running at ${PORT}`)
})