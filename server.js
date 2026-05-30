const mongoose = require("mongoose");
const dns = require("dns");
const {createActivity , getActicity, deleteActivity} = require("./controllers/activityController");
const cors = require("cors");

const express = require("express");
dns.setServers(["8.8.8.8", "8.8.4.4"]);


const app = express();
app.use(express.json());
app.use(cors());

const mongo_url = "mongodb+srv://chrisjoeroby_db_user:yPyuZo8NY8SMN32t@cluster0.cslgrfe.mongodb.net/?appName=Cluster0"
                          
mongoose
    .connect(mongo_url)
    .then(() => console.log("MongoDB connected sucessfully"))
    .catch((err) => console.log("Unable to connect MongoDB",err));

app.post("/create",createActivity);
app.get("/",getActicity);
app.delete("/:id",deleteActivity);


app.listen(8080, () => {
    console.log("Server is listening at port 8080");
});