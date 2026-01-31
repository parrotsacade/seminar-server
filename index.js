const express = require("express");
const app = express();
const cors = require("cors");

app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
  res.send("Server Ready");
});

// Database Start Here

const { MongoClient, ServerApiVersion } = require("mongodb");
const uri =
  "mongodb+srv://parrotsacademyteacher_db_user:q0ecIBhh8aiGMCMn@cluster0.1msvaql.mongodb.net/?appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    const seminarCollection = client.db("seminarDB").collection("peoples");

    await client.connect();

    app.post("/seminar", async (req, res) => {
      const data = req?.body;
      const result = await seminarCollection.insertOne(data);
      res.send(result);
      res.json({
        msg: "Data Insert Successfully",
        data: result,
      });
    });

    app.get("/seminar",async(req,res)=>{
     const result = await seminarCollection.find().toArray()
     res.send(result)
    })

    await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!",
    );
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);

app.listen(5000, () => {
  console.log("server is runing on 5000");
});
