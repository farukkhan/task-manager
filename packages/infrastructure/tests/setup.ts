import dotenv from "dotenv";

dotenv.config({
  path: ".env.test",
});

if (process.env.NODE_ENV === "development" && process.env.DATABASE_URL) {
  const { host, pathname } = new URL(process.env.DATABASE_URL);
  console.log(`TEST DATABASE: ${host}${pathname}`);
}
