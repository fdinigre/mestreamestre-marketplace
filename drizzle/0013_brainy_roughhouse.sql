CREATE TABLE `follows` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`sellerId` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `follows_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `products` ADD `tags` text;--> statement-breakpoint
ALTER TABLE `products` ADD `hasAnswerKey` int DEFAULT 0;--> statement-breakpoint
ALTER TABLE `products` ADD `mainImageIndex` int DEFAULT 0;--> statement-breakpoint
ALTER TABLE `users` ADD `followerCount` int DEFAULT 0 NOT NULL;