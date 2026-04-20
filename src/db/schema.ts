import * as s from "drizzle-orm/sqlite-core";

export const activities = s.sqliteTable("activities", {
  id: s.integer().primaryKey({autoIncrement: true}).notNull(),
  type: s.text({enum: ['binary', 'numeric', 'qualitative']}).notNull(),
  name: s.text().notNull(),
  description: s.text(),
})

export const activityQualitiesLabels = s.sqliteTable("activity_qualities_labels", {
  id: s.integer().primaryKey({autoIncrement: true}).notNull(),
  label: s.text().notNull(),
  order: s.integer().notNull(),
  activityId: s.integer("activity_id").references(() => activities.id),
})

export const activityRecord = s.sqliteTable("activity_record", {
  id: s.integer().primaryKey({autoIncrement: true}).notNull(),
  value: s.integer().notNull(),
  note: s.text(),
  timestamp: s.integer({mode: 'timestamp_ms'}),
})
