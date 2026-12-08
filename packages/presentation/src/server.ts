import { createApp } from "./app";

const app = createApp();

app.listen(3000, (error?: Error) => {
  if (error) {
    console.error("Failed to start server", error);
    process.exit(1);
  }

  console.log("Server is running on port 3000");
});
