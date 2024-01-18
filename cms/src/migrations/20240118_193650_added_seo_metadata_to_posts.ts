import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { sql } from 'drizzle-orm'

export async function up({ payload }: MigrateUpArgs): Promise<void> {
await payload.db.drizzle.execute(sql`

ALTER TABLE "posts" ADD COLUMN "description" varchar;
ALTER TABLE "posts" ADD COLUMN "meta_title" varchar;
ALTER TABLE "posts" ADD COLUMN "meta_description" varchar;
ALTER TABLE "posts_rels" ADD COLUMN "media_id" integer;
ALTER TABLE "_posts_v" ADD COLUMN "version_description" varchar;
ALTER TABLE "_posts_v" ADD COLUMN "version_meta_title" varchar;
ALTER TABLE "_posts_v" ADD COLUMN "version_meta_description" varchar;
ALTER TABLE "_posts_v_rels" ADD COLUMN "media_id" integer;
DO $$ BEGIN
 ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "media"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
 ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "media"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
`);

};

export async function down({ payload }: MigrateDownArgs): Promise<void> {
await payload.db.drizzle.execute(sql`

ALTER TABLE "posts_rels" DROP CONSTRAINT "posts_rels_media_id_media_id_fk";

ALTER TABLE "_posts_v_rels" DROP CONSTRAINT "_posts_v_rels_media_id_media_id_fk";

ALTER TABLE "posts" DROP COLUMN IF EXISTS "description";
ALTER TABLE "posts" DROP COLUMN IF EXISTS "meta_title";
ALTER TABLE "posts" DROP COLUMN IF EXISTS "meta_description";
ALTER TABLE "posts_rels" DROP COLUMN IF EXISTS "media_id";
ALTER TABLE "_posts_v" DROP COLUMN IF EXISTS "version_description";
ALTER TABLE "_posts_v" DROP COLUMN IF EXISTS "version_meta_title";
ALTER TABLE "_posts_v" DROP COLUMN IF EXISTS "version_meta_description";
ALTER TABLE "_posts_v_rels" DROP COLUMN IF EXISTS "media_id";`);

};
