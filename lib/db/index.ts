import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { calls } from "./schema";

// Create the connection
const connectionString = process.env.DATABASE_URL!;
const client = postgres(connectionString);
export const db = drizzle(client, { schema: { calls } });

// Export the schema for use in other parts of the application
export { calls } from "./schema";
export type { Call, NewCall, CallOutcome } from "./schema";
