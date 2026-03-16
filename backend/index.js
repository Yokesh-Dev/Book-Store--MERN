import express, { response } from "express";
import mongoose from "mongoose";
import { PORT, mongoDBURL } from "./config.js";
import { Book } from "./models/bookModel.js";
import cors from "cors";
import bookRoute from "./routes/booksRoute.js";

const app = express();

// Allow all orgin with default cors of(*)
app.use(cors());
// Allow custom Orgins

/* 
app.use(
  cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["content-Type"],
  })
);

*/
//Middleware parsing
app.use(express.json());
app.get("/", (request, respose) => {
  console.log(request);
  return respose.status(200).send("All is Well");
});

app.use("/books", bookRoute);

//Monggose setup
mongoose
  .connect(mongoDBURL)
  .then(() => {
    console.log("App connected to database");
    app.listen(PORT, () => {
      console.log(`App is listening to port: ${PORT}`);
    });
  })
  .catch((error) => {
    console.log(error);
  });
