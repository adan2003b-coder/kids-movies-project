-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Jul 21, 2025 at 04:41 PM
-- Server version: 10.4.28-MariaDB
-- PHP Version: 8.0.28

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `adan_hala_movies`
--
CREATE DATABASE IF NOT EXISTS `adan_hala_movies` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE `adan_hala_movies`;

-- --------------------------------------------------------

--
-- Table structure for table `ages`
--

CREATE TABLE `ages` (
  `id` int(11) NOT NULL,
  `label` varchar(10) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `ages`
--

INSERT INTO `ages` (`id`, `label`) VALUES
(1, '3+'),
(2, '5+'),
(3, '7+');

-- --------------------------------------------------------

--
-- Table structure for table `categories`
--

CREATE TABLE `categories` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `categories`
--

INSERT INTO `categories` (`id`, `name`) VALUES
(2, 'Adventure'),
(1, 'Cartoon'),
(4, 'Comedy'),
(3, 'Disney');

-- --------------------------------------------------------

--
-- Table structure for table `favorites`
--

CREATE TABLE `favorites` (
  `id` int(11) NOT NULL,
  `user_email` varchar(100) DEFAULT NULL,
  `movie_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `favorites`
--

INSERT INTO `favorites` (`id`, `user_email`, `movie_id`) VALUES
(19, 'adan2003b@gmail.com', 8);

-- --------------------------------------------------------

--
-- Table structure for table `movies`
--

CREATE TABLE `movies` (
  `id` int(11) NOT NULL,
  `movie_name` varchar(100) NOT NULL,
  `description` text DEFAULT NULL,
  `category_id` int(11) DEFAULT NULL,
  `age_id` int(11) DEFAULT NULL,
  `image` varchar(250) NOT NULL,
  `mp3` varchar(250) NOT NULL,
  `views` int(11) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `movies`
--

INSERT INTO `movies` (`id`, `movie_name`, `description`, `category_id`, `age_id`, `image`, `mp3`, `views`) VALUES
(6, 'Sofia the First', 'ילדה כפרייה שבעקבות נישואיה של אמה מירנדה למלך רולנד השני הופכת לבת מלוכה, דבר לו קשה לה להתרגל. בנוסף לקושי להתנהג כבת מלוכה, סופיה מתקשה להתחבר לאחיה החדשים, אמבר וג\'יימס. לאחר שהיא מספרת על כך לאמה, המלך רולנד מביא לה תליון מיוחד בעל כוחות קסומים, אותו סדריק המכשף של הממלכה מעוניין להשיג. התליון מאפשר לסופיה לתקשר עם חיות, ובמהלך הסרט, כשהיא נכנסת לצרה, הוא מזמן את הנסיכה סינדרלה שנחלצת לעזרתה.', 3, 1, '/uploads/1748975204916_sofiaaa.jpg', '/uploads/1748975204918_×× ×¡××× ×¡××¤×× ××¨××©×× ×.mp4', 0),
(7, 'Shrek', 'שרק, עוג ירוק שחי בבדידות, נאלץ להציל נסיכה — ומגלה בדרך חברים חדשים, אהבה, והמון רגעים מצחיקים.', 1, 3, '/uploads/1749836754507_shrek.jpg', '/uploads/1749836754508_Shrek 1 (2001).mp4', 0),
(8, 'Despicable Me', 'גרו, נבל-על שרוצה לגנוב את הירח, מגלה שהחיים משתנים כששלוש ילדות מתוקות נכנסות לחייו.', 1, 2, '/uploads/1752364164868_Despicable Me.jpg', '/uploads/1752364164869_Despicable.Me.2010.Hdtv.Hebdub.Xvid-Eliran Gozlan.mp4', 0),
(9, 'The Boss Baby', 'תינוק בחליפה שמגיע למשפחה חדשה עם משימה סודית — להציל את אהבת ההורים.', 1, 2, '/uploads/1752364217071_the boss baby.jpg', '/uploads/1752364217117_The Boss Baby.mp4', 0),
(10, 'The Smurfs', 'כשהדרדסים מוצאים את עצמם בעיר הגדולה, הם יוצאים להרפתקה מסוכנת כדי להציל את הכפר שלהם.', 2, 1, '/uploads/1749836882084_the smurfs.jpg', '/uploads/1749836882086_videoplayback (1).mp4', 0),
(11, 'Madagascar', 'חיות ניו-יורקיות מגלות את הג׳ונגל האמיתי במדגסקר ויוצאות למסע מצחיק.', 2, 2, '/uploads/1752752334917_madagascar.jpg', '/uploads/1752752334923_Madagascar (2005).ia.mp4', 0),
(12, 'Rio', 'בלו, תוכי כחול מבוית, יוצא להרפתקה בריו דה ז׳ניירו ומגלה חברות ואהבה.', 2, 2, '/uploads/1752752563678_rio.jpeg', '/uploads/1752752563679_Rio (2011).mp4', 0),
(14, 'Moana', 'מואנה יוצאת למסע אמיץ להציל את האי שלה ומגלה את הכוח הפנימי שבה.', 3, 2, '/uploads/1752752679225_moana.jpeg', '/uploads/1752752679226_Moana.mp4', 0),
(15, 'Zootopia', 'ארנבת שוטרת מתמודדת עם תעלומה בעולם של חיות צבעוניות וחכמות.', 3, 2, '/uploads/1752752743266_zootopia.jpg', '/uploads/1752752743267_Zootopia.2016.1080p.BDRip.LATiNO.ENG.x264.AC3.DTS.mp4', 0),
(16, 'SpongeBob', 'בובספוג ופטריק יוצאים להציל את קראסטי קראב במסע מצחיק מתחת לים.', 4, 2, '/uploads/1752752808098_SpongeBob.jpg', '/uploads/1752752808099_The SpongeBob SquarePants Movie Widescreen [2004].mp4', 0),
(17, 'Kung Fu Panda', 'פו, פנדה מגושם, נבחר להציל את העמק באמצעות קונג-פו למרות כל הסיכויים.', 4, 2, '/uploads/1752752841853_Kung Fu Panda.jpg', '/uploads/1752752841854_Kung Fu Panda.mp4', 0),
(18, 'Finding Nemo', 'אב דג יוצא למסע מרגש ברחבי האוקיינוס כדי למצוא את בנו האובד.', 4, 1, '/uploads/1752760588956_finding nemo.jpeg', '/uploads/1752760588960_Finding Nemo (2003D) 1080.mp4', 0),
(19, 'Cinderella', 'נערה טובה וחמלה נלחמת באכזריות משפחתה ומגלה שהקסם יכול לשנות את חייה', 3, 1, '/uploads/1752763126298_Cinderella.jpeg', '/uploads/1752763126324_(S01E18) Cinderella II Dreams Come True (2002).ia.mp4', 0),
(20, 'Beauty and the Beast', 'צעירה חכמה נלכדת בטירה מסתורית ומגלה שהאהבה חזקה מהכל', 3, 3, '/uploads/1752761921146_(Beauty and the Beast).webp', '/uploads/1752761921147_(S01E06) Beauty and the Beast The Enchanted Christmas (1997).mp4', 0),
(21, 'The Lion King', 'סימבה, גור אריות צעיר, יוצא למסע לגלות את זהותו ולתפוס את מקומו כמלך הסוואנה', 2, 2, '/uploads/1752762230604_king of the lion simba.jpeg', '/uploads/1752762230604_(S01E09) The Lion King II Simba\'s Pride (1998).mp4', 0),
(22, 'The Jungle Book 2', 'מוגלי חוזר לג\'ונגל להרפתקה חדשה עם חבריו, אך שיר חאן עדיין מהווה איום', 1, 2, '/uploads/1752762640567_The Jungle Book 2.webp', '/uploads/1752762640568_(S01E23) The Jungle Book 2 (2003).mp4', 0);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `password`, `role`) VALUES
(17, 'manager', 'Kidsmovies144@gmail.com', '$2a$10$nUl3M9jJYvMgSxSEYAc6.Oa6H/3o/0UsAVS1m202iSKDXSmvXvtIi', 'manager'),
(18, 'adan', 'adan2003b@gmail.com', '$2a$10$ZXQVQMsJFlEYYz5/MGCJ1ezRJgDr3n6AXoTahxyaxR9oo1E86ph.m', 'user'),
(19, 'firas', 'ferasabohmd2022@icloud.com', '$2a$10$9CYl.KfFC753qyknINBkt.vDJYnoIgJiQ5R5w4FUDnPRnvF.9Qowm', 'user');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `ages`
--
ALTER TABLE `ages`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `label` (`label`);

--
-- Indexes for table `categories`
--
ALTER TABLE `categories`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `name` (`name`);

--
-- Indexes for table `favorites`
--
ALTER TABLE `favorites`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_email` (`user_email`),
  ADD KEY `favorites_ibfk_2` (`movie_id`);

--
-- Indexes for table `movies`
--
ALTER TABLE `movies`
  ADD PRIMARY KEY (`id`),
  ADD KEY `category_id` (`category_id`),
  ADD KEY `age_id` (`age_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `ages`
--
ALTER TABLE `ages`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `categories`
--
ALTER TABLE `categories`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `favorites`
--
ALTER TABLE `favorites`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=20;

--
-- AUTO_INCREMENT for table `movies`
--
ALTER TABLE `movies`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=23;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `favorites`
--
ALTER TABLE `favorites`
  ADD CONSTRAINT `favorites_ibfk_1` FOREIGN KEY (`user_email`) REFERENCES `users` (`email`),
  ADD CONSTRAINT `favorites_ibfk_2` FOREIGN KEY (`movie_id`) REFERENCES `movies` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `movies`
--
ALTER TABLE `movies`
  ADD CONSTRAINT `movies_ibfk_1` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`),
  ADD CONSTRAINT `movies_ibfk_2` FOREIGN KEY (`age_id`) REFERENCES `ages` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
