ALTER TABLE `purchases` ADD `commissionRate` int DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE `purchases` ADD `commissionAmount` int DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE `purchases` ADD `sellerAmount` int DEFAULT 0 NOT NULL;