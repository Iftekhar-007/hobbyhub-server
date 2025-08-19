require("dotenv").config();
const express = require("express");
const app = express();
const cors = require("cors");
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// name : HobbyHub
// pass: HobbyHub
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
// console.log(process.env.DB_USER, process.env.DB_PASS);
// const uri = `mongodb+srv://<${process.env.DB_USER}>:<${process.env.DB_PASS}>@iftekharbases.ulu3uwc.mongodb.net/?retryWrites=true&w=majority&appName=IftekharBases`;

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@iftekharbases.ulu3uwc.mongodb.net/?retryWrites=true&w=majority&appName=IftekharBases`;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});
async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)

    const database = client.db("HobbyHub");
    const usersCollection = database.collection("users");
    const groupsCollection = database.collection("groups");

    app.post("/users", async (req, res) => {
      const data = req.body;
      // console.log("after db data", data);
      const result = await usersCollection.insertOne(data);
      // console.log(result);
      res.send(result);
    });

    app.get("/users", async (req, res) => {
      const result = await usersCollection.find().toArray();
      res.send(result);
    });

    app.post("/groups", async (req, res) => {
      const data = req.body;
      const result = await groupsCollection.insertOne(data);
      res.send(result);
    });

    app.get("/groups", async (req, res) => {
      const result = await groupsCollection.find().toArray();
      res.send(result);
    });

    app.get("/groups/:id", async (req, res) => {
      const id = req.params.id;
      console.log(id);
      const query = { _id: new ObjectId(id) };
      const result = await groupsCollection.findOne(query);
      res.send(result);
    });

    app.get("/groups-by-email", async (req, res) => {
      const email = req.query.email;
      if (!email) {
        return res.status(400).send({ error: "Email query param missing" });
      }

      const query = { email: email };
      const result = await groupsCollection.find(query).toArray();
      res.send(result);
    });

    app.delete("/groups-by-email/:id", async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await groupsCollection.deleteOne(query);
      res.send(result);
    });

    app.put("/groups/:id", async (req, res) => {
      const id = req.params.id;
      const filter = { _id: new ObjectId(id) };
      const options = { upsert: true };
      const updatedGroup = req.body;
      const updatedDoc = {
        $set: updatedGroup,
      };

      const result = await groupsCollection.updateOne(
        filter,
        updatedDoc,
        options
      );

      res.send(result);
    });

    // await client.connect();
    // Send a ping to confirm a successful connection
    // await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);

app.get("/", (req, res) => {
  res.send("Hobby Hub Is Cooking");
});

app.listen(port, () => {
  console.log(`running on ${port}`);
});
