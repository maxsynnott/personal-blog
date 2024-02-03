import { MigrateDownArgs, MigrateUpArgs } from "@payloadcms/db-postgres";
import { sql } from "drizzle-orm";

export async function up({ payload }: MigrateUpArgs): Promise<void> {
	await payload.db.drizzle.execute(sql`

ALTER TABLE "posts" DROP COLUMN IF EXISTS "body_html";`);
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
	await payload.db.drizzle.execute(sql`

ALTER TABLE "posts" ADD COLUMN "body_html" varchar;`);
}
