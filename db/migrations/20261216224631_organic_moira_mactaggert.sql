CREATE TABLE `votes` (
	`id` text PRIMARY KEY NOT NULL,
	`jargonId` text NOT NULL,
	`userEmail` text NOT NULL,
	`voteType` text NOT NULL,
	`createdAt` text NOT NULL
);
