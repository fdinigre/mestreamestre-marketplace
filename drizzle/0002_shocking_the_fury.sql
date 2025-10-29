ALTER TABLE `products` MODIFY COLUMN `coverImageUrl` varchar(500);--> statement-breakpoint
ALTER TABLE `products` MODIFY COLUMN `fileType` varchar(50) NOT NULL;--> statement-breakpoint
ALTER TABLE `products` MODIFY COLUMN `fileUrl` varchar(500) NOT NULL;--> statement-breakpoint
ALTER TABLE `products` MODIFY COLUMN `fileKey` varchar(500) NOT NULL;--> statement-breakpoint
ALTER TABLE `products` ADD `educationLevel` enum('educacao_infantil','fundamental_anos_iniciais','fundamental_anos_finais','ensino_medio','eja','educacao_especial');--> statement-breakpoint
ALTER TABLE `products` ADD `specificGrade` varchar(50);--> statement-breakpoint
ALTER TABLE `products` ADD `bnccCompetencies` text;--> statement-breakpoint
ALTER TABLE `products` ADD `experienceFields` text;--> statement-breakpoint
ALTER TABLE `products` ADD `resourceType` varchar(100);--> statement-breakpoint
ALTER TABLE `products` ADD `themes` text;