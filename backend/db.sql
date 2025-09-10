-- phpMyAdmin SQL Dump
-- version 5.2.2
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3306
-- Generation Time: Aug 19, 2025 at 01:23 PM
-- Server version: 10.11.10-MariaDB
-- PHP Version: 7.2.34

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `u322448640_tend`
--

-- --------------------------------------------------------

--
-- Table structure for table `contact_submissions`
--

CREATE TABLE `contact_submissions` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `subject` varchar(255) NOT NULL,
  `message` text NOT NULL,
  `submission_date` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `contact_submissions`
--

INSERT INTO `contact_submissions` (`id`, `name`, `email`, `subject`, `message`, `submission_date`) VALUES
(1, 'Sagar Soni', 'sonisagar70244@gmail.com', 'fdafdafda', 'zcZCsC', '2025-08-17 12:24:46'),
(2, 'Sagar Soni', 'sonisagar70244@gmail.com', 'fdafdafda', 'dfgdfgdfgdg', '2025-08-18 10:34:02');

-- --------------------------------------------------------

--
-- Table structure for table `jobs`
--

CREATE TABLE `jobs` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `company` varchar(255) NOT NULL,
  `location` varchar(255) NOT NULL,
  `description` text NOT NULL,
  `category` varchar(50) NOT NULL,
  `post_date` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `jobs`
--

INSERT INTO `jobs` (`id`, `title`, `company`, `location`, `description`, `category`, `post_date`) VALUES
(1, 'Operations Manager', 'Mohit Services & Supliers', 'dehradhun', 'Operations managers ensure the seamless and timely execution of a company\'s operations. They manage people, core operations, budgets, project delivery, and corporate strategy. These managers are accountable for fostering the growth and development of their managed teams, contributing significantly to an organization\'s sustainable growth.\r\n\r\nSkilled operations managers use problem-solving and managerial expertise to supervise daily business operations. Their primary objective is to ensure the prudent allocation and utilization of resources to bolster the company\'s financial success.', 'Skilled', '2025-08-17 18:13:54'),
(2, 'Warehouse worker', 'Mohit Services & Supliers', 'Dehradun', 'Their duties include receiving, storing, picking, packing, and shipping orders, as well as maintaining inventory and a safe work environment. \r\nHere\'s a more detailed breakdown of the common responsibilities:\r\nReceiving and Storage:\r\nUnloading trucks and receiving incoming shipments.\r\nChecking in merchandise and verifying quantities against purchase orders.\r\nSorting and placing items on shelves, in bins, or designated storage areas.\r\nMaintaining accurate inventory records.\r\nEnsuring proper storage and organization of materials. \r\nOrder Fulfillment:\r\nPicking and filling orders from stock based on customer requirements.\r\nPacking and preparing orders for shipment.\r\nOperating warehouse equipment, such as forklifts and pallet jacks, to move materials. \r\nShipping:\r\nLoading and unloading materials for shipping.\r\nPreparing parcels and packages for shipment.\r\nEnsuring orders are shipped accurately and on time. \r\nInventory Management:\r\nConducting inventory counts and reporting discrepancies.\r\nMaintaining a clean and organized workspace.\r\nDisposing of packing materials and waste safely. \r\nOther Responsibilities:\r\nOperating warehouse equipment safely and efficiently.\r\nComplying with all safety and regulatory standards.\r\nMaintaining a clean and safe working environment.\r\nCollaborating with team members to meet daily productivity targets.\r\nReporting any issues or discrepancies to supervisors.\r\nTraining new employees on warehouse procedures. ', 'Unskilled', '2025-08-17 20:26:20'),
(3, 'Office Administrator – Remote (India) – PAN India ', 'PAN INDIA', 'PAN INDIA', 'We are hiring Office Administrators for a remote, work-from-home role open to candidates across India. This is a great opportunity for fresh graduates or early-career professionals to gain administrative experience in a fast-paced environment. You will manage schedules, organize documents, and support day-to-day operations to ensure smooth workflows.\r\n\r\n\r\nResponsibilities\r\n\r\nMaintain calendars, schedule meetings, and coordinate appointments.\r\nOrganize and manage Microsoft Excel and Google Sheets documents.\r\nPrepare reports, presentations, and correspondence.\r\nRespond to internal requests and route information to the correct teams.\r\nAssist with vendor management, expense tracking, and operational tasks.\r\n\r\n\r\nQualifications\r\n\r\nBachelor’s degree or high school diploma in any discipline.\r\nProficient in MS Office (Word, Excel, PowerPoint) and Google Workspace.\r\nStrong organizational and multitasking skills.\r\nGood written and spoken English communication.\r\nFreshers encouraged to apply.', 'Unskilled', '2025-08-18 07:40:28'),
(4, 'Loader / Unloader', 'EMPSKILL AND ITECHCARE PVT LTD', 'Bengaluru South, Karnataka, India', 'About the job\r\nCompany Description\r\n \r\nWe are into manpower sourcing\r\n\r\n Role Description\r\n \r\nThis is a full-time on-site role located in Bengaluru South for a Loader / Unloader. The Loader / Unloader will be responsible for loading and unloading goods, ensuring safe and efficient handling of materials, adhering to safety protocols, and maintaining a clean and organized work environment. Additional duties may include tracking inventory, reporting discrepancies, and coordinating with other team members to ensure smooth operations.\r\n\r\n Qualifications\r\n \r\nExperience in material handling, loading, and unloading\r\nKnowledge of safety protocols and regulations\r\nAbility to work independently and as part of a team\r\nGood physical stamina and the capacity to lift heavy objects\r\nBasic organizational and communication skills\r\nHigh school diploma or equivalent is preferred\r\nPrior experience in a similar role is beneficial', 'Unskilled', '2025-08-18 08:12:38'),
(5, 'General Labor', ' Kept Companies', 'Mumbai, Maharashtra, India · 4 months ago ·', 'About the job\r\nKept Companies is the largest self-performing commercial cleaning and maintenance company in the nation. With nine leading brands and over 100 locations nationwide servicing industries including restaurant, solar, retail, transportation and supermarket. Kept Companies is the leading provider of commercial fleet washing, retail equipment refurbishing and sales, refrigeration, hood, coil and solar panel cleaning and parking lot services in the nation.\r\n\r\nWe Have The Following Immediate Openings In Your Area\r\n\r\nPressure Washer\r\nWindow Cleaner\r\nHood Cleaner\r\nTruck Washer\r\nIndustrial Cleaning/Sanitation \r\nand Many MORE!\r\n\r\nThese roles are a field position (not inside) and requires working in most weather conditions.\r\n\r\nA background check will be completed.\r\n\r\nQualifications\r\n\r\nHigh School Diploma or equivalent\r\nValid Driver’s License with clean driving record\r\nDOT medical card is a plus\r\nAttention to detail and ability to work efficiently.\r\nHands on Equipment Repair Experience is a plus\r\nStrong Customer service skills to interact with clients in a professional manner.\r\nAbility to work independently as well as part of a team.\r\nAbility to operate smart phone or tablet.\r\n\r\nNote: This job description is not intended to be all-inclusive. Employees may perform other related duties as assigned to meet the ongoing needs of the organization.', 'Unskilled', '2025-08-18 08:15:08'),
(6, 'steel fixer ', 'Seabairgroup staffing solutions', 'New Delhi, Delhi, India ', 'About the job\r\nCompany Description\r\n\r\nSeabair group staffing solutions \r\n\r\n\r\n\r\nRole Description\r\n\r\nThis is a full-time on-site role located in New Delhi. The positions available are for Steel Fixer, Shuttering Carpenter, Helper, Mason, and Driver. Day-to-day tasks may involve the following:\r\n\r\n\r\nSteel Fixer: Cutting, bending, and fixing steel bars in place for reinforcing concrete structures. Reading and interpreting engineering drawings.\r\nShuttering Carpenter: Constructing formwork (shuttering) to retain wet concrete in the construction of structures like beams, columns, and slabs. Using hand and power tools efficiently.\r\nHelper: Assisting skilled construction workers with their tasks, preparing construction sites, loading and unloading materials, and maintaining site cleanliness.\r\nMason: Laying bricks, stones, and blocks for the construction of walls, foundations, partitions, and other structures. Mixing mortar, cutting shapes, and ensuring the structural integrity of masonry work.\r\nDriver: Safely transporting materials and workers to various construction sites. Maintaining vehicles and adhering to traffic regulations.\r\nCivil foreman A civil foreman is a crucial role in civil engineering, overseeing and coordinating construction projects to ensure they are completed safely, efficiently, on time, and within budget. They act as a link between management, engineers, and the on-site construction\r\nCleaner . A Cleaner is responsible for maintaining cleanliness and order in various settings, including offices, homes, and commercial spaces. Their duties include sweeping, mopping, dusting, vacuuming, and emptying trash bins. They also clean and sanitize restrooms and replenish supplies. Ultimately, a cleaner ensures a tidy, sanitary, and presentable environment.\r\n Warehouse Helper A Warehouse Helper assists with the day-to-day operations within a warehouse, performing a variety of tasks related to the movement, storage, and organization of goods. This role often involves physical labor, such as lifting and moving items, as well as maintaining a clean and organized workspace\r\n', 'Skilled', '2025-08-18 08:16:11'),
(7, ' carpenter', 'Seabairgroup staffing solutions', 'New Delhi, Delhi, India · 2 weeks ag', 'About the job\r\nCompany Description\r\n\r\nSeabair group staffing solutions \r\n\r\n\r\n\r\nRole Description\r\n\r\nThis is a full-time on-site role located in New Delhi. The positions available are for Steel Fixer, Shuttering Carpenter, Helper, Mason, and Driver. Day-to-day tasks may involve the following:\r\n\r\n\r\nSteel Fixer: Cutting, bending, and fixing steel bars in place for reinforcing concrete structures. Reading and interpreting engineering drawings.\r\nShuttering Carpenter: Constructing formwork (shuttering) to retain wet concrete in the construction of structures like beams, columns, and slabs. Using hand and power tools efficiently.\r\nHelper: Assisting skilled construction workers with their tasks, preparing construction sites, loading and unloading materials, and maintaining site cleanliness.\r\nMason: Laying bricks, stones, and blocks for the construction of walls, foundations, partitions, and other structures. Mixing mortar, cutting shapes, and ensuring the structural integrity of masonry work.\r\nDriver: Safely transporting materials and workers to various construction sites. Maintaining vehicles and adhering to traffic regulations.\r\nCivil foreman A civil foreman is a crucial role in civil engineering, overseeing and coordinating construction projects to ensure they are completed safely, efficiently, on time, and within budget. They act as a link between management, engineers, and the on-site construction\r\nCleaner . A Cleaner is responsible for maintaining cleanliness and order in various settings, including offices, homes, and commercial spaces. Their duties include sweeping, mopping, dusting, vacuuming, and emptying trash bins. They also clean and sanitize restrooms and replenish supplies. Ultimately, a cleaner ensures a tidy, sanitary, and presentable environment.\r\n Warehouse Helper A Warehouse Helper assists with the day-to-day operations within a warehouse, performing a variety of tasks related to the movement, storage, and organization of goods. This role often involves physical labor, such as lifting and moving items, as well as maintaining a clean and organized workspace', 'Experienced', '2025-08-18 08:17:56'),
(8, 'Solar pv simulation_internship', ' Solar Complete firm', 'India · 2 weeks ago ', 'About the job\r\nThis is Internship offers beginner level learning plus working on solar pv simulation project using PVsyst software. It is ideal for students looking to build a career in solar energy.\r\n\r\n\r\nDuration: 2 months \r\n\r\n\r\nMode: Online/Remote , PC or Laptop is mandatory.\r\n\r\n\r\nKey Learning Outcomes:\r\n\r\n\r\n\r\nUnderstanding the basics of grid-connected residential solar systems\r\n\r\nIntroduction to PVsyst software interface and simulation workflow\r\n\r\nImporting meteorological data and defining system parameters\r\n\r\nSystem sizing, orientation, and tilt optimization\r\n\r\nInverter selection and PV array design\r\n\r\nThermal & ohmic losses discussion.\r\n\r\n\r\nTasks\r\n\r\nFirst 1 month -> Attend solar PV simulation software (PVSyst) online training modules (recorded sessions plus live doubt clarifications session by solar industry experience people ) - at your flexible timings and complete it within 1 month and give training evaluation. This will give your theoritical knowledge.\r\n\r\nNext 1 month -> Attend one project work remotely on PVSyst software. This will give your Practical knowledge. Also, participate in study, research, data collection & ppts making work related to PVSyst software in next 1 month. This will give your practical knowledge.\r\n\r\n\r\nRequirements\r\n\r\nEngineering/Diploma/Science students passionate about solar energy\r\n\r\nBeginners interested in renewable energy & solar plant design\r\n\r\nNo prior software or PV experience required.\r\n\r\n\r\nBenefits\r\n1. Connect & work remotely with solar industry people (10+ experience).\r\n\r\n\r\n2. Get solar PV simulation software (PVSyst) access.\r\n\r\n\r\n3. Get theoritical understanding of solar pv simulation via 1 month online training on PVSyst software.\r\n\r\n\r\n4. Get practical experience of solar pv simulation via 1 month remote project work on solar power plant.\r\n\r\n\r\n5. Get project completion certificate.\r\n\r\n\r\n6. Get performance based stipend as per our remote project KPI\'s (to be given only to top performers, not all).', 'Inexperienced', '2025-08-18 08:25:23');

-- --------------------------------------------------------

--
-- Table structure for table `job_applications`
--

CREATE TABLE `job_applications` (
  `id` int(11) NOT NULL,
  `job_title` varchar(255) NOT NULL,
  `full_name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `resume_path` varchar(255) NOT NULL,
  `application_date` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `job_applications`
--

INSERT INTO `job_applications` (`id`, `job_title`, `full_name`, `email`, `phone`, `resume_path`, `application_date`) VALUES
(4, 'Operations Manager', 'Not Specified', 'Not Specified', 'Not Specified', '../../uploads/resumes/resume_68a238735f8230.39200843-Screenshot (1).png', '2025-08-17 20:15:47'),
(5, 'Operations Manager', 'Sagar Soni', 'sonisagar70244@gmail.com', '07310895946', '../../uploads/resumes/resume_68a239a2344ce1.47769219-github .png', '2025-08-17 20:20:50'),
(6, ' carpenter', 'Sagar Soni', 'sonisagar70244@gmail.com', '+917310895946', '../../uploads/resumes/resume_68a300f0edb548.11763865-643fd30354f1c3aed6fe2cb0f34d3137.jpg', '2025-08-18 10:31:12'),
(7, 'Solar pv simulation_internship', 'Sagar Soni', 'sonisagar70244@gmail.com', '+917310895946', '../../uploads/resumes/resume_68a477d7b0d079.67247973-github .png', '2025-08-19 13:10:47'),
(8, 'Solar pv simulation_internship', 'Sagar Soni', 'sonisagar70244@gmail.com', '+917310895946', '../../uploads/resumes/resume_68a477d9ed0198.00244712-github .png', '2025-08-19 13:10:49'),
(9, 'Solar pv simulation_internship', 'Sagar Soni', 'sonisagar70244@gmail.com', '+917310895946', '../../uploads/resumes/resume_68a477db491656.16334121-github .png', '2025-08-19 13:10:51');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `username` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `phone` varchar(20) NOT NULL,
  `password` varchar(255) NOT NULL,
  `profile_image` varchar(255) DEFAULT 'default.jpg',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `username`, `email`, `phone`, `password`, `profile_image`, `created_at`) VALUES
(1, 'sagar', 'sonisagar70244@gmail.com', '+917310895946', '$2y$10$P5XvXQJF2Abc8ur9pwibF.jeKj6EDCcAMWaRxlu2EuFi4qcc2YYwy', 'profile_68a1ac6ee050d3.05493740.jpg', '2025-08-17 10:18:22');

-- --------------------------------------------------------

--
-- Table structure for table `verifications`
--

CREATE TABLE `verifications` (
  `id` int(11) NOT NULL,
  `candidate_first_name` varchar(255) NOT NULL,
  `candidate_last_name` varchar(255) NOT NULL,
  `father_first_name` varchar(255) DEFAULT NULL,
  `father_last_name` varchar(255) DEFAULT NULL,
  `gender` varchar(10) DEFAULT NULL,
  `dob` date NOT NULL,
  `permanent_address` text NOT NULL,
  `present_address` text NOT NULL,
  `phone` varchar(20) NOT NULL,
  `email` varchar(255) NOT NULL,
  `police_station` varchar(255) DEFAULT NULL,
  `birth_place` varchar(255) DEFAULT NULL,
  `uan_number` varchar(50) DEFAULT NULL,
  `esic_number` varchar(50) DEFAULT NULL,
  `aadhar_number` varchar(20) NOT NULL,
  `pan_number` varchar(20) NOT NULL,
  `aadhar_upload_path` varchar(255) DEFAULT NULL,
  `pan_upload_path` varchar(255) DEFAULT NULL,
  `bank_upload_path` varchar(255) DEFAULT NULL,
  `education_upload_path` varchar(255) DEFAULT NULL,
  `submission_date` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `verifications`
--

INSERT INTO `verifications` (`id`, `candidate_first_name`, `candidate_last_name`, `father_first_name`, `father_last_name`, `gender`, `dob`, `permanent_address`, `present_address`, `phone`, `email`, `police_station`, `birth_place`, `uan_number`, `esic_number`, `aadhar_number`, `pan_number`, `aadhar_upload_path`, `pan_upload_path`, `bank_upload_path`, `education_upload_path`, `submission_date`) VALUES
(1, 'Sagar', 'Soni', 'Sagar', 'Soni', 'Male', '2025-08-12', 'Behind district hospital moren', 'Old jail road ganesh pura more', '07310895946', 'sonisagar70244@gmail.com', 'eqrqreq', 'wefrqefrqe', '32432542', '45426546', '42642642', '6426426', '../../uploads/verifications/aadhar_upload_68a1c342069351.96352323-643fd30354f1c3aed6fe2cb0f34d3137.jpg', '../../uploads/verifications/pan_upload_68a1c34206bca3.33145347-643fd30354f1c3aed6fe2cb0f34d3137.jpg', '../../uploads/verifications/bank_upload_68a1c34207c736.70838216-643fd30354f1c3aed6fe2cb0f34d3137.jpg', '../../uploads/verifications/education_upload_68a1c34207ec30.18672180-643fd30354f1c3aed6fe2cb0f34d3137.jpg', '2025-08-17 11:55:46'),
(2, 'Sagar', 'Soni', 'Hemant soni', 'Soni', 'Male', '2025-08-30', 'Sahastradhara road near it park', 'Old jail road ganesh pura more', '+917310895946', 'sonisagar70244@gmail.com', 'Dehradun', 'Morena ', '12313133', '8758585', '131313123132', '87578578587', '../../uploads/verifications/aadhar_upload_68a2d7787000b2.26523543-7595_1616452840_10782_.png', '../../uploads/verifications/pan_upload_68a2d778701880.81522440-643fd30354f1c3aed6fe2cb0f34d3137.jpg', '../../uploads/verifications/bank_upload_68a2d778702a99.41873441-image_2.jpg', '../../uploads/verifications/education_upload_68a2d77870e271.26615769-Ducks-0025-718x1024.webp', '2025-08-18 07:34:16'),
(3, 'Sagar', 'Soni', 'HEmant ', 'Soni', 'Male', '2025-08-30', 'Sahastradhara road near it park', 'Old jail road ganesh pura more', '+917310895946', 'sonisagar70244@gmail.com', 'Dehradun', 'Morena ', '36437264732647', '54456454', '45454754', '45478976', '../../uploads/verifications/aadhar_upload_68a30162310491.34696498-643fd30354f1c3aed6fe2cb0f34d3137.jpg', '../../uploads/verifications/pan_upload_68a301623123b0.68625612-7595_1616452840_10782_.png', '../../uploads/verifications/bank_upload_68a30162313071.97015027-Ducks-0025-718x1024.webp', '../../uploads/verifications/education_upload_68a301623140d4.54683047-Ducks-0025-718x1024.webp', '2025-08-18 10:33:06');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `contact_submissions`
--
ALTER TABLE `contact_submissions`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `jobs`
--
ALTER TABLE `jobs`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `job_applications`
--
ALTER TABLE `job_applications`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `username` (`username`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indexes for table `verifications`
--
ALTER TABLE `verifications`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `contact_submissions`
--
ALTER TABLE `contact_submissions`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `jobs`
--
ALTER TABLE `jobs`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `job_applications`
--
ALTER TABLE `job_applications`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `verifications`
--
ALTER TABLE `verifications`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
