import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { sql } from 'drizzle-orm'

export async function up({ payload }: MigrateUpArgs): Promise<void> {
await payload.db.drizzle.execute(sql`

ALTER TABLE "posts_rels" DROP CONSTRAINT "posts_rels_media_id_media_id_fk";

ALTER TABLE "_posts_v_rels" DROP CONSTRAINT "_posts_v_rels_media_id_media_id_fk";

ALTER TABLE "posts_rels" DROP COLUMN IF EXISTS "media_id";
ALTER TABLE "_posts_v_rels" DROP COLUMN IF EXISTS "media_id";`);

};

export async function down({ payload }: MigrateDownArgs): Promise<void> {
await payload.db.drizzle.execute(sql`

ALTER TABLE "posts_rels" ADD COLUMN "media_id" integer;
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
