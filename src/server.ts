import app from "./app";
import config from "./config";
import initDB from "./config/db";

// Start server after DB initialization
initDB().then(() => {
  app.listen(config.port, () => {
    console.log(`Server is running at http://localhost:${config.port}`);
  });
});
