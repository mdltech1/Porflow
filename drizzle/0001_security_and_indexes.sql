CREATE TABLE "rate_limits" (
	"key" text PRIMARY KEY NOT NULL,
	"count" integer NOT NULL,
	"reset_at" timestamp with time zone NOT NULL
);
--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "session_version" integer DEFAULT 0 NOT NULL;--> statement-breakpoint
CREATE INDEX "rate_limits_reset_at_idx" ON "rate_limits" USING btree ("reset_at");--> statement-breakpoint
CREATE INDEX "accounts_user_id_idx" ON "accounts" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "analytics_portfolio_visited_idx" ON "analytics" USING btree ("portfolio_id","visited_at");--> statement-breakpoint
CREATE INDEX "contact_messages_portfolio_created_idx" ON "contact_messages" USING btree ("portfolio_id","created_at");--> statement-breakpoint
CREATE INDEX "education_portfolio_order_idx" ON "education" USING btree ("portfolio_id","order");--> statement-breakpoint
CREATE INDEX "experiences_portfolio_order_idx" ON "experiences" USING btree ("portfolio_id","order");--> statement-breakpoint
CREATE INDEX "password_resets_user_id_idx" ON "password_resets" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "portfolios_user_id_idx" ON "portfolios" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "projects_portfolio_order_idx" ON "projects" USING btree ("portfolio_id","order");--> statement-breakpoint
CREATE INDEX "services_portfolio_order_idx" ON "services" USING btree ("portfolio_id","order");--> statement-breakpoint
CREATE INDEX "sessions_user_id_idx" ON "sessions" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "skills_portfolio_order_idx" ON "skills" USING btree ("portfolio_id","order");