const express = require("express");
const app = express();
const PORT = 5000;
const appRouter = require("./src/routes/routes");

app.use(express.json());
app.use("/",appRouter);


app.listen(PORT, () => console.log("App live on port", PORT));