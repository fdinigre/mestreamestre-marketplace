CREATE TABLE `bundle_products` (
	`id` int AUTO_INCREMENT NOT NULL,
	`bundleId` int NOT NULL,
	`productId` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `bundle_products_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `bundles` (
	`id` int AUTO_INCREMENT NOT NULL,
	`sellerId` int NOT NULL,
	`title` varchar(200) NOT NULL,
	`description` text,
	`discountPercentage` int NOT NULL,
	`coverImageUrl` varchar(500),
	`status` enum('draft','published','archived') NOT NULL DEFAULT 'draft',
	`salesCount` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `bundles_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `products` ADD `fileSize` int;--> statement-breakpoint
ALTER TABLE `products` ADD `previewFileUrl` varchar(500);--> statement-breakpoint
ALTER TABLE `products` ADD `previewFileKey` varchar(500);--> statement-breakpoint
ALTER TABLE `products` ADD `previewFileSize` int;