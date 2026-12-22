CREATE TABLE `profiles` (
	`email` text PRIMARY KEY NOT NULL,
	`displayName` text NOT NULL,
	`nameKey` text NOT NULL,
	`updatedAt` text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `profiles_nameKey_unique` ON `profiles` (`nameKey`);