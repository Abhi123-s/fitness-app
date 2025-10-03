const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/trainers", require("./routes/trainers"));
app.use("/api/classes", require("./routes/classes"));
app.use("/api/plans", require("./routes/plans"));
app.use("/api/inquiries", require("./routes/inquiries"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
