import { app } from "./app.js";
import { connectDB } from "./db/index.js";

connectDB().then(() => {
  try {
    app.listen(process.env.PORT || 3000, () => {
      console.log(
        `Server is listening, just like she once used to, on port  ${process.env.PORT}`
      );
    });
  } catch (error) {
    console.log(
      `Server failed to listen, just like she did later \n Please try again, Server might listen `
    );
  }
});
