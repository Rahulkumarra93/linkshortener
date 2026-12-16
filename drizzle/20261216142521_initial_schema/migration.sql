CREATE TABLE "click_events" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "click_events_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"linkId" integer NOT NULL,
	"clickedAt" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "links" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "links_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"clerkUserId" text NOT NULL,
	"originalUrl" text NOT NULL,
	"shortCode" text NOT NULL UNIQUE,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "click_events_link_id_clicked_at_idx" ON "click_events" ("linkId","clickedAt");--> statement-breakpoint
CREATE INDEX "links_clerk_user_id_idx" ON "links" ("clerkUserId");--> statement-breakpoint
ALTER TABLE "click_events" ADD CONSTRAINT "click_events_linkId_links_id_fkey" FOREIGN KEY ("linkId") REFERENCES "links"("id") ON DELETE CASCADE;