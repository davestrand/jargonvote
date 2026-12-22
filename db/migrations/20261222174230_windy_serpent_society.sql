-- void:allow-destructive
-- Replaces thumbs up/down votes with the 1-5 Cringe Meter (ratings table).
CREATE TABLE `ratings` (
	`id` text PRIMARY KEY NOT NULL,
	`jargonId` text NOT NULL,
	`userEmail` text NOT NULL,
	`rating` integer NOT NULL,
	`createdAt` text NOT NULL,
	`updatedAt` text NOT NULL,
	FOREIGN KEY (`jargonId`) REFERENCES `jargon`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `ratings_jargon_user_unique` ON `ratings` (`jargonId`,`userEmail`);--> statement-breakpoint
DROP TABLE `votes`;--> statement-breakpoint
ALTER TABLE `jargon` DROP COLUMN `upvotes`;--> statement-breakpoint
ALTER TABLE `jargon` DROP COLUMN `downvotes`;
