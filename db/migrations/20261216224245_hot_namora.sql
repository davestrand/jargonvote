CREATE TABLE `jargon` (
	`id` text PRIMARY KEY NOT NULL,
	`phrase` text NOT NULL,
	`description` text,
	`createdAt` text NOT NULL,
	`createdBy` text NOT NULL,
	`upvotes` integer DEFAULT 0 NOT NULL,
	`downvotes` integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `jargon_phrase_unique` ON `jargon` (`phrase`);