ALTER TABLE `users` ADD `storefrontSlug` varchar(100);--> statement-breakpoint
ALTER TABLE `users` ADD CONSTRAINT `users_storefrontSlug_unique` UNIQUE(`storefrontSlug`);