CREATE TABLE `job_alert` (
	`id` varchar(36) NOT NULL,
	`user_id` varchar(36) NOT NULL,
	`keyword` varchar(100) NOT NULL DEFAULT '',
	`emirate` varchar(50) NOT NULL DEFAULT '',
	`category` varchar(80) NOT NULL DEFAULT '',
	`last_checked_at` datetime(3) NOT NULL,
	`enabled` boolean NOT NULL DEFAULT true,
	CONSTRAINT `job_alert_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `job_alert` ADD CONSTRAINT `job_alert_user_id_user_id_fk` FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON DELETE no action ON UPDATE no action;