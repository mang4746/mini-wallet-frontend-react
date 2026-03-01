import { defineConfig } from "cypress";
import dotenv from "dotenv"

dotenv.config()

export default defineConfig({
  allowCypressEnv: false,

  e2e: {
    baseUrl: `http://localhost:${process.env.VITE_PORT}`,
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    env: {
      apiUrl: process.env.VITE_API_URL,
    }
  },
});
