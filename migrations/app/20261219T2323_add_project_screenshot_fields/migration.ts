#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/9e427674e5e577876614c11353b4a87bcb2e898b922ead47e488d14c36bef478/contract';
import startContract from '../../snapshots/9e427674e5e577876614c11353b4a87bcb2e898b922ead47e488d14c36bef478/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/bdaf26398091fd50467eaf6eb6595cb52c7bc8d3cde549cbc610a40ba14d4fb1/contract';
import endContract from '../../snapshots/bdaf26398091fd50467eaf6eb6595cb52c7bc8d3cde549cbc610a40ba14d4fb1/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, rawSql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  // blogPost.tags and its check constraint already exist in the live database
  // (the migration graph was behind the deployed schema), so this migration is
  // written idempotently: it only adds what is genuinely missing.
  override get operations() {
    return [
      rawSql({
        id: 'add_project_screenshot_columns',
        label: 'Add cachedScreenshotUrl and screenshotUpdatedAt to project',
        operationClass: 'additive',
        // @ts-expect-error -- rawSql execute accepts a SQL string
        execute: `
          ALTER TABLE "public"."project" ADD COLUMN IF NOT EXISTS "cachedScreenshotUrl" text;
          ALTER TABLE "public"."project" ADD COLUMN IF NOT EXISTS "screenshotUpdatedAt" timestamptz;
          ALTER TABLE "public"."blogPost" ADD COLUMN IF NOT EXISTS "tags" text[] DEFAULT '{}' NOT NULL;
          DO $$
          BEGIN
            IF NOT EXISTS (
              SELECT 1 FROM pg_constraint WHERE conname = 'blogPost_tags_elem_not_null_aecbe9e2'
            ) THEN
              ALTER TABLE "public"."blogPost" ADD CONSTRAINT "blogPost_tags_elem_not_null_aecbe9e2" CHECK (array_position("tags", NULL) IS NULL);
            END IF;
          END $$;
        `,
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
