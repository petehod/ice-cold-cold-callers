import {
  pgTable,
  uuid,
  timestamp,
  text,
  boolean,
  pgEnum,
} from "drizzle-orm/pg-core";

// Define the outcome enum
export const callOutcomeEnum = pgEnum("call_outcome", [
  "NoAnswer",
  "Voicemail",
  "GatekeeperNoPass",
  "GatekeeperPass",
  "SpokeToDM",
  "MeetingBooked",
  "CallbackScheduled",
  "NotInterested",
  "WrongNumber",
]);

// Define the calls table
export const calls = pgTable("calls", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").notNull(),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
  company: text("company"),
  contactName: text("contact_name"),
  hitGatekeeper: boolean("hit_gatekeeper").default(false).notNull(),
  passedGatekeeper: boolean("passed_gatekeeper").default(false).notNull(),
  spokeToDecisionMaker: boolean("spoke_to_decision_maker")
    .default(false)
    .notNull(),
  bookedMeeting: boolean("booked_meeting").default(false).notNull(),
  leftVoicemail: boolean("left_voicemail").default(false).notNull(),
  outcome: callOutcomeEnum("outcome").notNull(),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Export types for use in the application
export type Call = typeof calls.$inferSelect;
export type NewCall = typeof calls.$inferInsert;
export type CallOutcome = (typeof callOutcomeEnum.enumValues)[number];
