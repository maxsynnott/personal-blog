import { MigrateDownArgs, MigrateUpArgs } from "@payloadcms/db-postgres";
import { sql } from "drizzle-orm";

export async function up({ payload }: MigrateUpArgs): Promise<void> {
	await payload.db.drizzle.execute(sql`

DO $$ BEGIN
 CREATE TYPE "enum_users_roles" AS ENUM('admin', 'user');
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;

CREATE TABLE IF NOT EXISTS "users_roles" (
	"order" integer NOT NULL,
	"parent_id" integer NOT NULL,
	"value" "enum_users_roles",
	"id" serial PRIMARY KEY NOT NULL
);

ALTER TABLE "users" ADD COLUMN "display_name" varchar NOT NULL;
ALTER TABLE "users" ADD COLUMN "sub" varchar NOT NULL;
CREATE INDEX IF NOT EXISTS "order_idx" ON "users_roles" ("order");
CREATE INDEX IF NOT EXISTS "parent_idx" ON "users_roles" ("parent_id");
CREATE UNIQUE INDEX IF NOT EXISTS "sub_idx" ON "users" ("sub");
ALTER TABLE "users" DROP COLUMN IF EXISTS "reset_password_token";
ALTER TABLE "users" DROP COLUMN IF EXISTS "reset_password_expiration";
ALTER TABLE "users" DROP COLUMN IF EXISTS "salt";
ALTER TABLE "users" DROP COLUMN IF EXISTS "hash";
ALTER TABLE "users" DROP COLUMN IF EXISTS "login_attempts";
ALTER TABLE "users" DROP COLUMN IF EXISTS "lock_until";
DO $$ BEGIN
 ALTER TABLE "users_roles" ADD CONSTRAINT "users_roles_parent_id_users_id_fk" FOREIGN KEY ("parent_id") REFERENCES "users"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
`);
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
	await payload.db.drizzle.execute(sql`

DROP TABLE "users_roles";
DROP INDEX IF EXISTS "sub_idx";
ALTER TABLE "users" ADD COLUMN "reset_password_token" varchar;
ALTER TABLE "users" ADD COLUMN "reset_password_expiration" timestamp(3) with time zone;
ALTER TABLE "users" ADD COLUMN "salt" varchar;
ALTER TABLE "users" ADD COLUMN "hash" varchar;
ALTER TABLE "users" ADD COLUMN "login_attempts" numeric;
ALTER TABLE "users" ADD COLUMN "lock_until" timestamp(3) with time zone;
ALTER TABLE "users" DROP COLUMN IF EXISTS "display_name";
ALTER TABLE "users" DROP COLUMN IF EXISTS "sub";`);
}
