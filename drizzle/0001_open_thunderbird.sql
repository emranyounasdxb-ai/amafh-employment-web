CREATE TABLE `policy_page` (
	`id` varchar(36) NOT NULL,
	`slug` varchar(190) NOT NULL,
	`title` varchar(200) NOT NULL,
	`category` varchar(100) NOT NULL,
	`summary` varchar(600) NOT NULL,
	`body` text NOT NULL,
	`version` varchar(30) NOT NULL DEFAULT 'Draft 1',
	`status` varchar(20) NOT NULL DEFAULT 'draft',
	`approved_at` datetime(3),
	`updated_at` datetime(3) NOT NULL,
	CONSTRAINT `policy_page_id` PRIMARY KEY(`id`),
	CONSTRAINT `policy_page_slug_unique` UNIQUE(`slug`)
);
