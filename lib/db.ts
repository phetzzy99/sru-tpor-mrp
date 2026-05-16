import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

export const hasDb = Boolean(process.env.DATABASE_URL);

const sql = hasDb ? neon(process.env.DATABASE_URL!) : null;

export const db = sql
  ? drizzle(sql, { schema })
  : (null as unknown as ReturnType<typeof drizzle>);
