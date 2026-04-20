ALTER TABLE `activity_record` RENAME COLUMN "value" TO "intValue";--> statement-breakpoint
ALTER TABLE `activity_record` RENAME COLUMN "timestamp" TO "createdAt";--> statement-breakpoint
ALTER TABLE `activity_record` ALTER COLUMN "intValue" TO "intValue" integer NOT NULL DEFAULT 0;--> statement-breakpoint
ALTER TABLE `activity_record` ALTER COLUMN "createdAt" TO "createdAt" integer NOT NULL DEFAULT unixepoch() * 1000;--> statement-breakpoint
ALTER TABLE `activity_record` ADD `floatValue` real DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE `activity_record` ADD `type` text NOT NULL;--> statement-breakpoint
ALTER TABLE `activity_record` ADD `activity_id` integer NOT NULL REFERENCES activities(id);--> statement-breakpoint
PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_activity_qualities_labels` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`label` text NOT NULL,
	`order` integer NOT NULL,
	`activity_id` integer NOT NULL,
	`createdAt` integer DEFAULT unixepoch() * 1000 NOT NULL,
	FOREIGN KEY (`activity_id`) REFERENCES `activities`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
INSERT INTO `__new_activity_qualities_labels`("id", "label", "order", "activity_id", "createdAt") SELECT "id", "label", "order", "activity_id", "createdAt" FROM `activity_qualities_labels`;--> statement-breakpoint
DROP TABLE `activity_qualities_labels`;--> statement-breakpoint
ALTER TABLE `__new_activity_qualities_labels` RENAME TO `activity_qualities_labels`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
ALTER TABLE `activities` ADD `createdAt` integer DEFAULT unixepoch() * 1000 NOT NULL;