# Database Setup

To support the new features, please run the following SQL commands in your database tool (e.g., phpMyAdmin).

## 1. Environment Configuration
Ensure your backend connects to the database by creating a `.env` file in the `server` directory (or updating the existing one) with your credentials:

```
DB_HOST=localhost
DB_USER=thaisum_moo
DB_PASSWORD=YOUR_PASSWORD_HERE
DB_NAME=moo
PORT=3000
```

## 2. Table Structure

If you already have the tables `activities` and `artisans` as shown in your screenshots, you just need to run the **Update Existing Tables** section. If you are starting fresh, use the **Full Table Creation** commands.

### Option A: Update Existing Tables (Recommended)
Run these commands if your tables already exist but are missing the new columns.

```sql
ALTER TABLE `activities` ADD COLUMN `category` VARCHAR(50) AFTER `description`;
ALTER TABLE `artisans` ADD COLUMN `price_description` VARCHAR(255) AFTER `phone`;
```

### Option B: Full Table Creation
Use these commands if you need to create the tables from scratch.

```sql
CREATE TABLE IF NOT EXISTS `activities` (
  `activity_id` int(11) NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `description` text NOT NULL,
  `category` varchar(50) DEFAULT NULL,
  `date` date DEFAULT NULL,
  `time` time DEFAULT NULL,
  `location` varchar(255) NOT NULL,
  `image_url` varchar(255) DEFAULT NULL,
  `contact_name` varchar(255) NOT NULL,
  `contact_phone` varchar(50) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`activity_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS `artisans` (
  `artisan_id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `skill` varchar(255) NOT NULL,
  `description` text NOT NULL,
  `address` varchar(255) NOT NULL,
  `phone` varchar(50) NOT NULL,
  `price_description` varchar(255) DEFAULT NULL,
  `image_url` varchar(255) DEFAULT NULL,
  `is_available` tinyint(1) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`artisan_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```
