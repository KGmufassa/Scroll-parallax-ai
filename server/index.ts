import { env } from "../src/config/env";
import { createApiServer } from "../src/api/server";

const app = createApiServer();

app.listen(env.PORT, () => {
  console.log(`API listening on ${env.PORT}`);
});
