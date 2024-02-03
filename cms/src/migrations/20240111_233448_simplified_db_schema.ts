import { MigrateDownArgs, MigrateUpArgs } from "@payloadcms/db-postgres";
import { sql } from "drizzle-orm";

export async function up({ payload }: MigrateUpArgs): Promise<void> {
	await payload.db.drizzle.execute(sql`

CREATE TABLE IF NOT EXISTS "users_rels" (
	"id" serial PRIMARY KEY NOT NULL,
	"order" integer,
	"parent_id" integer NOT NULL,
	"path" varchar NOT NULL,
	"media_id" integer
);

ALTER TABLE "posts_rels" DROP CONSTRAINT "posts_rels_authors_id_authors_id_fk";

ALTER TABLE "_posts_v_rels" DROP CONSTRAINT "_posts_v_rels_authors_id_authors_id_fk";

DROP TABLE "users_roles";
DROP TABLE "authors" CASCADE;
DROP TABLE "authors_rels";
DROP INDEX IF EXISTS "sub_idx";
ALTER TABLE "users" ADD COLUMN "reset_password_token" varchar;
ALTER TABLE "users" ADD COLUMN "reset_password_expiration" timestamp(3) with time zone;
ALTER TABLE "users" ADD COLUMN "salt" varchar;
ALTER TABLE "users" ADD COLUMN "hash" varchar;
ALTER TABLE "users" ADD COLUMN "login_attempts" numeric;
ALTER TABLE "users" ADD COLUMN "lock_until" timestamp(3) with time zone;
ALTER TABLE "posts_rels" ADD COLUMN "users_id" integer;
ALTER TABLE "_posts_v_rels" ADD COLUMN "users_id" integer;
CREATE INDEX IF NOT EXISTS "order_idx" ON "users_rels" ("order");
CREATE INDEX IF NOT EXISTS "parent_idx" ON "users_rels" ("parent_id");
CREATE INDEX IF NOT EXISTS "path_idx" ON "users_rels" ("path");
DO $$ BEGIN
 ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_users_id_users_id_fk" FOREIGN KEY ("users_id") REFERENCES "users"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
 ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_users_id_users_id_fk" FOREIGN KEY ("users_id") REFERENCES "users"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;

ALTER TABLE "users" DROP COLUMN IF EXISTS "sub";
ALTER TABLE "posts_rels" DROP COLUMN IF EXISTS "authors_id";
ALTER TABLE "_posts_v_rels" DROP COLUMN IF EXISTS "authors_id";
DO $$ BEGIN
 ALTER TABLE "users_rels" ADD CONSTRAINT "users_rels_parent_id_users_id_fk" FOREIGN KEY ("parent_id") REFERENCES "users"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
 ALTER TABLE "users_rels" ADD CONSTRAINT "users_rels_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "media"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
`);
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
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

CREATE TABLE IF NOT EXISTS "authors" (
	"id" serial PRIMARY KEY NOT NULL,
	"display_name" varchar NOT NULL,
	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
);

CREATE TABLE IF NOT EXISTS "authors_rels" (
	"id" serial PRIMARY KEY NOT NULL,
	"order" integer,
	"parent_id" integer NOT NULL,
	"path" varchar NOT NULL,
	"users_id" integer,
	"media_id" integer
);

ALTER TABLE "posts_rels" DROP CONSTRAINT "posts_rels_users_id_users_id_fk";

ALTER TABLE "_posts_v_rels" DROP CONSTRAINT "_posts_v_rels_users_id_users_id_fk";

DROP TABLE "users_rels";
ALTER TABLE "users" ADD COLUMN "sub" varchar NOT NULL;
ALTER TABLE "posts_rels" ADD COLUMN "authors_id" integer;
ALTER TABLE "_posts_v_rels" ADD COLUMN "authors_id" integer;
CREATE INDEX IF NOT EXISTS "order_idx" ON "users_roles" ("order");
CREATE INDEX IF NOT EXISTS "parent_idx" ON "users_roles" ("parent_id");
CREATE INDEX IF NOT EXISTS "created_at_idx" ON "authors" ("created_at");
CREATE INDEX IF NOT EXISTS "order_idx" ON "authors_rels" ("order");
CREATE INDEX IF NOT EXISTS "parent_idx" ON "authors_rels" ("parent_id");
CREATE INDEX IF NOT EXISTS "path_idx" ON "authors_rels" ("path");
CREATE UNIQUE INDEX IF NOT EXISTS "sub_idx" ON "users" ("sub");
DO $$ BEGIN
 ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_authors_id_authors_id_fk" FOREIGN KEY ("authors_id") REFERENCES "authors"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
 ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_authors_id_authors_id_fk" FOREIGN KEY ("authors_id") REFERENCES "authors"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;

ALTER TABLE "users" DROP COLUMN IF EXISTS "reset_password_token";
ALTER TABLE "users" DROP COLUMN IF EXISTS "reset_password_expiration";
ALTER TABLE "users" DROP COLUMN IF EXISTS "salt";
ALTER TABLE "users" DROP COLUMN IF EXISTS "hash";
ALTER TABLE "users" DROP COLUMN IF EXISTS "login_attempts";
ALTER TABLE "users" DROP COLUMN IF EXISTS "lock_until";
ALTER TABLE "posts_rels" DROP COLUMN IF EXISTS "users_id";
ALTER TABLE "_posts_v_rels" DROP COLUMN IF EXISTS "users_id";
DO $$ BEGIN
 ALTER TABLE "users_roles" ADD CONSTRAINT "users_roles_parent_id_users_id_fk" FOREIGN KEY ("parent_id") REFERENCES "users"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
 ALTER TABLE "authors_rels" ADD CONSTRAINT "authors_rels_parent_id_authors_id_fk" FOREIGN KEY ("parent_id") REFERENCES "authors"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
 ALTER TABLE "authors_rels" ADD CONSTRAINT "authors_rels_users_id_users_id_fk" FOREIGN KEY ("users_id") REFERENCES "users"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
 ALTER TABLE "authors_rels" ADD CONSTRAINT "authors_rels_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "media"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
`);
}
