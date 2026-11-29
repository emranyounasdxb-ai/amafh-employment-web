CREATE TABLE `account` (
	`id` varchar(36) NOT NULL,
	`account_id` varchar(255) NOT NULL,
	`provider_id` varchar(100) NOT NULL,
	`user_id` varchar(36) NOT NULL,
	`access_token` text,
	`refresh_token` text,
	`id_token` text,
	`access_token_expires_at` datetime(3),
	`refresh_token_expires_at` datetime(3),
	`scope` text,
	`password` text,
	`created_at` datetime(3) NOT NULL,
	`updated_at` datetime(3) NOT NULL,
	CONSTRAINT `account_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `application` (
	`id` varchar(36) NOT NULL,
	`job_id` varchar(36) NOT NULL,
	`candidate_id` varchar(36) NOT NULL,
	`cv_file_id` varchar(36) NOT NULL,
	`profile_snapshot` json NOT NULL,
	`cover_letter` text NOT NULL,
	`status` varchar(30) NOT NULL DEFAULT 'submitted',
	`shared_with_employer` boolean NOT NULL DEFAULT false,
	`created_at` datetime(3) NOT NULL,
	`updated_at` datetime(3) NOT NULL,
	CONSTRAINT `application_id` PRIMARY KEY(`id`),
	CONSTRAINT `one_application_per_job` UNIQUE(`job_id`,`candidate_id`)
);
--> statement-breakpoint
CREATE TABLE `application_event` (
	`id` varchar(36) NOT NULL,
	`application_id` varchar(36) NOT NULL,
	`actor_id` varchar(36) NOT NULL,
	`status` varchar(30) NOT NULL,
	`message` text NOT NULL,
	`private` boolean NOT NULL DEFAULT false,
	`created_at` datetime(3) NOT NULL,
	CONSTRAINT `application_event_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `audit` (
	`id` varchar(36) NOT NULL,
	`actor_id` varchar(36) NOT NULL,
	`action` varchar(80) NOT NULL,
	`entity_id` varchar(36) NOT NULL,
	`detail` text NOT NULL,
	`created_at` datetime(3) NOT NULL,
	CONSTRAINT `audit_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `candidate_profile` (
	`user_id` varchar(36) NOT NULL,
	`phone` varchar(40) NOT NULL,
	`emirate` varchar(50) NOT NULL,
	`headline` varchar(160) NOT NULL,
	`summary` text NOT NULL,
	`skills` varchar(1000) NOT NULL,
	`experience_years` int NOT NULL DEFAULT 0,
	`cv_file_id` varchar(36),
	`updated_at` datetime(3) NOT NULL,
	CONSTRAINT `candidate_profile_user_id` PRIMARY KEY(`user_id`)
);
--> statement-breakpoint
CREATE TABLE `company` (
	`id` varchar(36) NOT NULL,
	`owner_id` varchar(36) NOT NULL,
	`name` varchar(180) NOT NULL,
	`website` varchar(500),
	`phone` varchar(40) NOT NULL,
	`industry` varchar(100) NOT NULL,
	`emirate` varchar(50) NOT NULL,
	`description` text NOT NULL,
	`status` varchar(20) NOT NULL DEFAULT 'pending',
	`review_note` text,
	`created_at` datetime(3) NOT NULL,
	`updated_at` datetime(3) NOT NULL,
	CONSTRAINT `company_id` PRIMARY KEY(`id`),
	CONSTRAINT `company_owner_id_unique` UNIQUE(`owner_id`)
);
--> statement-breakpoint
CREATE TABLE `hiring_request` (
	`id` varchar(36) NOT NULL,
	`company_id` varchar(36) NOT NULL,
	`title` varchar(150) NOT NULL,
	`emirate` varchar(50) NOT NULL,
	`category` varchar(80) NOT NULL,
	`headcount` int NOT NULL,
	`description` text NOT NULL,
	`status` varchar(30) NOT NULL DEFAULT 'submitted',
	`created_at` datetime(3) NOT NULL,
	`updated_at` datetime(3) NOT NULL,
	CONSTRAINT `hiring_request_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `interview` (
	`id` varchar(36) NOT NULL,
	`application_id` varchar(36) NOT NULL,
	`scheduled_at` datetime(3) NOT NULL,
	`location` varchar(500) NOT NULL,
	`status` varchar(20) NOT NULL DEFAULT 'scheduled',
	`created_at` datetime(3) NOT NULL,
	CONSTRAINT `interview_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `job` (
	`id` varchar(36) NOT NULL,
	`company_id` varchar(36) NOT NULL,
	`hiring_request_id` varchar(36),
	`title` varchar(150) NOT NULL,
	`slug` varchar(190) NOT NULL,
	`description` text NOT NULL,
	`requirements` text NOT NULL,
	`category` varchar(80) NOT NULL,
	`emirate` varchar(50) NOT NULL,
	`employment_type` varchar(30) NOT NULL,
	`workplace` varchar(30) NOT NULL,
	`salary_min` int,
	`salary_max` int,
	`experience_years` int NOT NULL DEFAULT 0,
	`status` varchar(20) NOT NULL DEFAULT 'draft',
	`published_at` datetime(3),
	`valid_through` datetime(3) NOT NULL,
	`created_by` varchar(36) NOT NULL,
	`created_at` datetime(3) NOT NULL,
	`updated_at` datetime(3) NOT NULL,
	CONSTRAINT `job_id` PRIMARY KEY(`id`),
	CONSTRAINT `job_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `notification` (
	`id` varchar(36) NOT NULL,
	`user_id` varchar(36) NOT NULL,
	`title` varchar(180) NOT NULL,
	`body` text NOT NULL,
	`href` varchar(500) NOT NULL,
	`read_at` datetime(3),
	`created_at` datetime(3) NOT NULL,
	CONSTRAINT `notification_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `outbox` (
	`id` varchar(36) NOT NULL,
	`recipient` varchar(255) NOT NULL,
	`subject` varchar(180) NOT NULL,
	`body` text NOT NULL,
	`status` varchar(20) NOT NULL DEFAULT 'pending',
	`attempts` int NOT NULL DEFAULT 0,
	`next_attempt_at` datetime(3) NOT NULL,
	`lock_token` varchar(36),
	`locked_until` datetime(3),
	`created_at` datetime(3) NOT NULL,
	CONSTRAINT `outbox_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `private_file` (
	`id` varchar(36) NOT NULL,
	`owner_id` varchar(36) NOT NULL,
	`storage_name` varchar(80) NOT NULL,
	`original_name` varchar(200) NOT NULL,
	`mime` varchar(100) NOT NULL,
	`size` int NOT NULL,
	`sha256` varchar(64) NOT NULL,
	`scan_status` varchar(20) NOT NULL,
	`created_at` datetime(3) NOT NULL,
	CONSTRAINT `private_file_id` PRIMARY KEY(`id`),
	CONSTRAINT `private_file_storage_name_unique` UNIQUE(`storage_name`)
);
--> statement-breakpoint
CREATE TABLE `rate_limit` (
	`id` varchar(255) NOT NULL,
	`key` varchar(255) NOT NULL,
	`count` int NOT NULL,
	`last_request` bigint NOT NULL,
	CONSTRAINT `rate_limit_id` PRIMARY KEY(`id`),
	CONSTRAINT `rate_limit_key_unique` UNIQUE(`key`)
);
--> statement-breakpoint
CREATE TABLE `saved_job` (
	`id` varchar(36) NOT NULL,
	`user_id` varchar(36) NOT NULL,
	`job_id` varchar(36) NOT NULL,
	`created_at` datetime(3) NOT NULL,
	CONSTRAINT `saved_job_id` PRIMARY KEY(`id`),
	CONSTRAINT `saved_job_unique` UNIQUE(`user_id`,`job_id`)
);
--> statement-breakpoint
CREATE TABLE `session` (
	`id` varchar(36) NOT NULL,
	`token` varchar(255) NOT NULL,
	`expires_at` datetime(3) NOT NULL,
	`user_id` varchar(36) NOT NULL,
	`ip_address` text,
	`user_agent` text,
	`created_at` datetime(3) NOT NULL,
	`updated_at` datetime(3) NOT NULL,
	CONSTRAINT `session_id` PRIMARY KEY(`id`),
	CONSTRAINT `session_token_unique` UNIQUE(`token`)
);
--> statement-breakpoint
CREATE TABLE `user` (
	`id` varchar(36) NOT NULL,
	`name` varchar(150) NOT NULL,
	`email` varchar(255) NOT NULL,
	`email_verified` boolean NOT NULL DEFAULT false,
	`image` text,
	`role` varchar(20) NOT NULL DEFAULT 'candidate',
	`created_at` datetime(3) NOT NULL,
	`updated_at` datetime(3) NOT NULL,
	CONSTRAINT `user_id` PRIMARY KEY(`id`),
	CONSTRAINT `user_email_unique` UNIQUE(`email`)
);
--> statement-breakpoint
CREATE TABLE `verification` (
	`id` varchar(36) NOT NULL,
	`identifier` varchar(255) NOT NULL,
	`value` text NOT NULL,
	`expires_at` datetime(3) NOT NULL,
	`created_at` datetime(3) NOT NULL,
	`updated_at` datetime(3) NOT NULL,
	CONSTRAINT `verification_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `account` ADD CONSTRAINT `account_user_id_user_id_fk` FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `application` ADD CONSTRAINT `application_job_id_job_id_fk` FOREIGN KEY (`job_id`) REFERENCES `job`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `application` ADD CONSTRAINT `application_candidate_id_user_id_fk` FOREIGN KEY (`candidate_id`) REFERENCES `user`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `application` ADD CONSTRAINT `application_cv_file_id_private_file_id_fk` FOREIGN KEY (`cv_file_id`) REFERENCES `private_file`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `application_event` ADD CONSTRAINT `application_event_application_id_application_id_fk` FOREIGN KEY (`application_id`) REFERENCES `application`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `application_event` ADD CONSTRAINT `application_event_actor_id_user_id_fk` FOREIGN KEY (`actor_id`) REFERENCES `user`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `audit` ADD CONSTRAINT `audit_actor_id_user_id_fk` FOREIGN KEY (`actor_id`) REFERENCES `user`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `candidate_profile` ADD CONSTRAINT `candidate_profile_user_id_user_id_fk` FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `candidate_profile` ADD CONSTRAINT `candidate_profile_cv_file_id_private_file_id_fk` FOREIGN KEY (`cv_file_id`) REFERENCES `private_file`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `company` ADD CONSTRAINT `company_owner_id_user_id_fk` FOREIGN KEY (`owner_id`) REFERENCES `user`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `hiring_request` ADD CONSTRAINT `hiring_request_company_id_company_id_fk` FOREIGN KEY (`company_id`) REFERENCES `company`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `interview` ADD CONSTRAINT `interview_application_id_application_id_fk` FOREIGN KEY (`application_id`) REFERENCES `application`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `job` ADD CONSTRAINT `job_company_id_company_id_fk` FOREIGN KEY (`company_id`) REFERENCES `company`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `job` ADD CONSTRAINT `job_hiring_request_id_hiring_request_id_fk` FOREIGN KEY (`hiring_request_id`) REFERENCES `hiring_request`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `job` ADD CONSTRAINT `job_created_by_user_id_fk` FOREIGN KEY (`created_by`) REFERENCES `user`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `notification` ADD CONSTRAINT `notification_user_id_user_id_fk` FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `private_file` ADD CONSTRAINT `private_file_owner_id_user_id_fk` FOREIGN KEY (`owner_id`) REFERENCES `user`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `saved_job` ADD CONSTRAINT `saved_job_user_id_user_id_fk` FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `saved_job` ADD CONSTRAINT `saved_job_job_id_job_id_fk` FOREIGN KEY (`job_id`) REFERENCES `job`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `session` ADD CONSTRAINT `session_user_id_user_id_fk` FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX `account_user_idx` ON `account` (`user_id`);--> statement-breakpoint
CREATE INDEX `application_candidate_idx` ON `application` (`candidate_id`);--> statement-breakpoint
CREATE INDEX `job_public_idx` ON `job` (`status`,`valid_through`);--> statement-breakpoint
CREATE INDEX `job_company_idx` ON `job` (`company_id`);--> statement-breakpoint
CREATE INDEX `session_user_idx` ON `session` (`user_id`);--> statement-breakpoint
CREATE INDEX `verification_identifier_idx` ON `verification` (`identifier`);