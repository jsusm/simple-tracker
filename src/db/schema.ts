import { sql } from "drizzle-orm";
import * as s from "drizzle-orm/sqlite-core";

export const ActivitiesTypes = ['binary', 'numeric', 'qualitative'] as const

export const activities = s.sqliteTable("activities", {
  id: s.integer().primaryKey({ autoIncrement: true }).notNull(),
  type: s.text({ enum: ActivitiesTypes }).notNull(),
  name: s.text().notNull(),
  description: s.text(),
  createdAt: s.integer({ mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
})

export const activityQualitiesLabels = s.sqliteTable("activity_qualities_labels", {
  id: s.integer().primaryKey({ autoIncrement: true }).notNull(),
  label: s.text().notNull(),
  order: s.integer().notNull(),
  activityId: s.integer("activity_id").notNull().references(() => activities.id, { onDelete: 'cascade' }),
  createdAt: s.integer({ mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
})

export const activityRecords = s.sqliteTable("activity_record", {
  id: s.integer().primaryKey({ autoIncrement: true }).notNull(),
  intValue: s.integer('intValue').notNull().default(0),
  floatValue: s.real('floatValue').notNull().default(0),
  type: s.text({ enum: ActivitiesTypes }).notNull(),
  note: s.text(),
  createdAt: s.integer({ mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  activityId: s.integer('activity_id').notNull().references(() => activities.id, { onDelete: 'cascade' })
})
