ALTER TABLE `bundles` ADD `moderationStatus` enum('pending','approved','rejected') DEFAULT 'pending' NOT NULL;--> statement-breakpoint
ALTER TABLE `bundles` ADD `moderatedBy` int;--> statement-breakpoint
ALTER TABLE `bundles` ADD `moderatedAt` timestamp;--> statement-breakpoint
ALTER TABLE `bundles` ADD `rejectionReason` text;--> statement-breakpoint
ALTER TABLE `products` ADD `moderationStatus` enum('pending','approved','rejected') DEFAULT 'pending' NOT NULL;--> statement-breakpoint
ALTER TABLE `products` ADD `moderatedBy` int;--> statement-breakpoint
ALTER TABLE `products` ADD `moderatedAt` timestamp;--> statement-breakpoint
ALTER TABLE `products` ADD `rejectionReason` text;