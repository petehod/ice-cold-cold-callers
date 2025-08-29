CREATE TYPE "public"."call_outcome" AS ENUM('NoAnswer', 'Voicemail', 'GatekeeperNoPass', 'GatekeeperPass', 'SpokeToDM', 'MeetingBooked', 'CallbackScheduled', 'NotInterested', 'WrongNumber');--> statement-breakpoint
CREATE TABLE "calls" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"timestamp" timestamp DEFAULT now() NOT NULL,
	"phone" text,
	"company" text,
	"contact_name" text,
	"hit_gatekeeper" boolean DEFAULT false NOT NULL,
	"passed_gatekeeper" boolean DEFAULT false NOT NULL,
	"spoke_to_decision_maker" boolean DEFAULT false NOT NULL,
	"booked_meeting" boolean DEFAULT false NOT NULL,
	"left_voicemail" boolean DEFAULT false NOT NULL,
	"callback_scheduled_at" timestamp,
	"outcome" "call_outcome" NOT NULL,
	"notes" text,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
