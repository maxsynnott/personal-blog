import { MigrateDownArgs, MigrateUpArgs } from "@payloadcms/db-postgres";
import { sql } from "drizzle-orm";

export async function up({ payload }: MigrateUpArgs): Promise<void> {
	await payload.db.drizzle.execute(sql`

CREATE TABLE IF NOT EXISTS "posts_rels" (
	"id" serial PRIMARY KEY NOT NULL,
	"order" integer,
	"parent_id" integer NOT NULL,
	"path" varchar NOT NULL,
	"authors_id" integer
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

ALTER TABLE "_posts_v_rels" ADD COLUMN "authors_id" integer;
CREATE INDEX IF NOT EXISTS "order_idx" ON "posts_rels" ("order");
CREATE INDEX IF NOT EXISTS "parent_idx" ON "posts_rels" ("parent_id");
CREATE INDEX IF NOT EXISTS "path_idx" ON "posts_rels" ("path");
CREATE INDEX IF NOT EXISTS "created_at_idx" ON "authors" ("created_at");
CREATE INDEX IF NOT EXISTS "order_idx" ON "authors_rels" ("order");
CREATE INDEX IF NOT EXISTS "parent_idx" ON "authors_rels" ("parent_id");
CREATE INDEX IF NOT EXISTS "path_idx" ON "authors_rels" ("path");
DO $$ BEGIN
 ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_authors_id_authors_id_fk" FOREIGN KEY ("authors_id") REFERENCES "authors"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
 ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_parent_id_posts_id_fk" FOREIGN KEY ("parent_id") REFERENCES "posts"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
 ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_authors_id_authors_id_fk" FOREIGN KEY ("authors_id") REFERENCES "authors"("id") ON DELETE cascade ON UPDATE no action;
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

export async function down({ payload }: MigrateDownArgs): Promise<void> {
	await payload.db.drizzle.execute(sql`

ALTER TABLE "_posts_v_rels" DROP CONSTRAINT "_posts_v_rels_authors_id_authors_id_fk";

DROP TABLE "posts_rels";
DROP TABLE "authors" CASCADE;
DROP TABLE "authors_rels";
ALTER TABLE "_posts_v_rels" DROP COLUMN IF EXISTS "authors_id";`);
}
