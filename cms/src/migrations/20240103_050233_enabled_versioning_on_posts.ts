import { MigrateDownArgs, MigrateUpArgs } from "@payloadcms/db-postgres";
import { sql } from "drizzle-orm";

export async function up({ payload }: MigrateUpArgs): Promise<void> {
	await payload.db.drizzle.execute(sql`

DO $$ BEGIN
 CREATE TYPE "enum_posts_status" AS ENUM('draft', 'published');
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
 CREATE TYPE "enum__posts_v_version_status" AS ENUM('draft', 'published');
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;

CREATE TABLE IF NOT EXISTS "_posts_v" (
	"id" serial PRIMARY KEY NOT NULL,
	"version_slug" varchar,
	"version_title" varchar,
	"version_body" jsonb,
	"version_updated_at" timestamp(3) with time zone,
	"version_created_at" timestamp(3) with time zone,
	"version__status" "enum__posts_v_version_status",
	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
	"latest" boolean,
	"autosave" boolean
);

CREATE TABLE IF NOT EXISTS "_posts_v_rels" (
	"id" serial PRIMARY KEY NOT NULL,
	"order" integer,
	"parent_id" integer NOT NULL,
	"path" varchar NOT NULL,
	"posts_id" integer
);

ALTER TABLE "posts" ALTER COLUMN "slug" DROP NOT NULL;
ALTER TABLE "posts" ADD COLUMN "_status" "enum_posts_status";
CREATE INDEX IF NOT EXISTS "version_slug_idx" ON "_posts_v" ("version_slug");
CREATE INDEX IF NOT EXISTS "created_at_idx" ON "_posts_v" ("created_at");
CREATE INDEX IF NOT EXISTS "updated_at_idx" ON "_posts_v" ("updated_at");
CREATE INDEX IF NOT EXISTS "latest_idx" ON "_posts_v" ("latest");
CREATE INDEX IF NOT EXISTS "autosave_idx" ON "_posts_v" ("autosave");
CREATE INDEX IF NOT EXISTS "order_idx" ON "_posts_v_rels" ("order");
CREATE INDEX IF NOT EXISTS "parent_idx" ON "_posts_v_rels" ("parent_id");
CREATE INDEX IF NOT EXISTS "path_idx" ON "_posts_v_rels" ("path");
DO $$ BEGIN
 ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_parent_id__posts_v_id_fk" FOREIGN KEY ("parent_id") REFERENCES "_posts_v"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
 ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_posts_id_posts_id_fk" FOREIGN KEY ("posts_id") REFERENCES "posts"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
`);
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
	await payload.db.drizzle.execute(sql`

DROP TABLE "_posts_v" CASCADE;
DROP TABLE "_posts_v_rels";
ALTER TABLE "posts" ALTER COLUMN "slug" SET NOT NULL;
ALTER TABLE "posts" DROP COLUMN IF EXISTS "_status";`);
}
