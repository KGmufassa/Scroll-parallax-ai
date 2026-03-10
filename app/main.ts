import { env } from "../src/config/env";

export function startApp(): void {
  console.log(`scroll-parallax-ai booting in ${env.NODE_ENV}`);
}
