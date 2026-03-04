require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const resumeRoutes = require("./routes/resumeRoutes");
const matcherRoutes = require("./routes/matcherRoutes");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use("/resume", resumeRoutes);
app.use("/matcher", matcherRoutes);

app.get("/", (req, res) => {
  res.send("Resume Matcher API running");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
