import "@std/dotenv/load";
import { App } from "./app.ts";
import { container } from "./lib/di/container.ts";

function bootstrap(): void {
  const app = container.get(App);
  app.init();
}

bootstrap();
