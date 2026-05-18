import app from "./app.js";
import connectDB from "./config/db.js";

const port = process.env.PORT || 5000;
const startServer = async () => {
  try {
    await connectDB();
    app.listen(port, () => {
      console.log(`Server is running on http://localhost:${port}`);
    });
  } catch (error) {
    console.log("Error connecting server ", error);
  }
};

startServer();
