-- phpMyAdmin SQL Dump
-- version 5.2.0
-- https://www.phpmyadmin.net/
--
-- Hôte : 127.0.0.1
-- Généré le : dim. 12 jan. 2025 à 22:10
-- Version du serveur : 10.4.27-MariaDB
-- Version de PHP : 8.0.25

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de données : `votting_system`
--

-- --------------------------------------------------------

--
-- Structure de la table `options`
--

CREATE TABLE `options` (
  `id_option` int(255) NOT NULL,
  `id_sondage` int(255) NOT NULL,
  `option_name` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `options`
--

INSERT INTO `options` (`id_option`, `id_sondage`, `option_name`) VALUES
(57, 44, 'Cours en présentiel'),
(58, 44, 'Cours en ligne'),
(59, 44, 'Étude autonome'),
(60, 45, 'Tablettes'),
(61, 45, 'Ordinateurs portables'),
(62, 45, 'Applications mobiles'),
(63, 46, 'Python'),
(64, 46, 'Java'),
(65, 46, 'JavaScript'),
(66, 47, 'Coursera'),
(67, 47, 'Udemy'),
(68, 47, 'Khan Academy'),
(69, 48, 'Intelligence artificielle'),
(70, 48, 'Développement web'),
(71, 48, 'Cybersécurité'),
(72, 48, 'Science des données'),
(73, 49, 'Livres électroniques'),
(74, 49, 'Vidéos éducatives'),
(75, 49, 'Podcasts éducatifs'),
(76, 50, 'Google Workspace'),
(77, 50, 'Microsoft Teams'),
(78, 51, 'Google Drive'),
(79, 51, 'Dropbox');

-- --------------------------------------------------------

--
-- Structure de la table `sondage`
--

CREATE TABLE `sondage` (
  `id_sondage` int(255) NOT NULL,
  `id_user` int(11) NOT NULL,
  `titre` varchar(255) NOT NULL,
  `description` text NOT NULL,
  `createdAt` date NOT NULL DEFAULT current_timestamp(),
  `dateEnd` date NOT NULL DEFAULT current_timestamp(),
  `isAccepted` tinyint(1) DEFAULT 0,
  `isvote` tinyint(1) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `sondage`
--

INSERT INTO `sondage` (`id_sondage`, `id_user`, `titre`, `description`, `createdAt`, `dateEnd`, `isAccepted`, `isvote`) VALUES
(44, 56, 'Méthodes d\'apprentissage préférées', 'Sondage sur les méthodes d\'apprentissage préférées des étudiants.', '2025-01-12', '2025-03-08', 1, 0),
(45, 56, 'Outils technologiques préférés', 'Sondage sur les outils technologiques préférés pour l\'éducation.', '2025-01-12', '2025-03-09', 0, 0),
(46, 53, 'Langages de programmation', 'Sondage sur les langages de programmation préférés des étudiants en informatique.', '2025-01-12', '2025-03-02', 1, 0),
(47, 57, 'Plateformes d\'apprentissage en ligne', 'Sondage sur les plateformes d\'apprentissage en ligne préférées.', '2025-01-12', '2025-02-22', 0, 0),
(48, 57, 'Sujets d\'intérêt en informatique', 'Sondage sur les sujets d\'intérêt en informatique.', '2025-01-12', '2025-02-15', 1, 0),
(49, 57, 'Ressources éducatives', 'Sondage sur les types de ressources éducatives préférées.', '2025-01-12', '2025-02-28', 1, 0),
(50, 57, 'Outils de collaboration', 'Sondage sur les outils de collaboration en ligne préférés pour les projets éducatifs.', '2025-01-12', '2025-02-21', 1, 0),
(51, 61, 'Préférences en matière de stockage en ligne', 'Sondage pour connaître les services de stockage en ligne les plus utilisés.\n', '2025-01-12', '2025-02-28', 1, 0);

-- --------------------------------------------------------

--
-- Structure de la table `user`
--

CREATE TABLE `user` (
  `id` int(11) NOT NULL,
  `firstName` varchar(255) NOT NULL,
  `lastName` varchar(255) NOT NULL,
  `birthday` date NOT NULL DEFAULT current_timestamp(),
  `phoneNumber` int(12) NOT NULL,
  `city` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) DEFAULT NULL,
  `isVerified` tinyint(1) DEFAULT 0,
  `isAdmin` tinyint(1) NOT NULL DEFAULT 0,
  `verificationToken` text NOT NULL,
  `resetTokenExpiry` date DEFAULT NULL,
  `resetToken` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

--
-- Déchargement des données de la table `user`
--

INSERT INTO `user` (`id`, `firstName`, `lastName`, `birthday`, `phoneNumber`, `city`, `email`, `password`, `isVerified`, `isAdmin`, `verificationToken`, `resetTokenExpiry`, `resetToken`) VALUES
(27, 'hasna', 'elbahraoui', '2025-01-06', 656831910, 'Safi', 'hasnaeelbahraoui918@gmail.com', '$2b$10$rGnikY1QbBcYqXdDQLPWJOQ2Y.pQHaE8jh2FEsrVt9d7EoPF6pYT2', 1, 0, 'f735dfe0ccd6616ddf4230210f702050fedb52e36230a31e646f249a7e53f30c', NULL, NULL),
(28, 'khadija', 'mottaki', '2025-01-15', 656831910, 'Safi', 'hasnaeelbahraoui@gmail.com', '$2b$10$EVlLg09LB6iX.ywTxcWVD.HnaE3y9tiR5RqyQIMC490woKtsoKJ8e', 1, 0, '32706b5ae3e6d06e117a2d23b7a1577fa8cc6fa4e883c8b9765b038cc9c8399b', NULL, NULL),
(31, 'Aya', 'Chahrani', '2005-03-18', 690018064, 'casablanca', 'ayachahrani@gmail.com', '$2b$10$pFRpyKQasF0YAkjZOT3YsuyGX76fK3sZbtR7DeJPZDDfE2Ud23YXa', 1, 1, 'd7c2396cacdeecf7af46d9425fae3e9e11e9f8d036a49aeeae41e62764402923', '2025-01-10', '9cde79e729bcf4458767800c2409690a1cb6909bffca3d7299258ac90c6a4380'),
(35, 'niama', 'fateh', '2025-01-21', 653834992, 'casablanca', 'niamaelfath@gmail.com', '$2b$10$7rdWjoYlAPOaEWdnNZjzQ.uRZIxH7xX.KsC2s45zmTKuZT2TNpVqC', 1, 0, 'b24c8850d1f12ce8c8e7a797fa85523a21d8d759d3e762891933d1961340fddf', NULL, NULL),
(46, 'zineb', 'eladly', '2025-01-03', 687739315, 'SAFI', 'hasnaeelbahraoui5@gmail.com', '$2b$10$l.Ak87yNo3iOcsl8kghgJOo.l5ejqUTUywcUkTdtj3c5GJGOcBlHa', 1, 0, '5dfcaecfd77cd7d02d949bd12372ec151c0a2d70741b317180f32685b9fc5a02', NULL, NULL),
(53, 'ali', 'chahrani', '2025-01-31', 690018064, 'casablanca', 'alicha@gmail.com', '$2b$10$Z9hyojB1YyQcVxrYtV06W.Y9Jm0ubm1Q.hkfWddNM/jkYTGZqhV1i', 1, 0, '20d67f484aaef28a60ed52219838afe43126794f36ddafca1a5c9a12e637c1a7', NULL, NULL),
(56, 'Saida', 'Rabahi', '1996-06-12', 687739315, 'Rabat', 'saida123@gmail.com', '$2b$10$eVqNRzpD2I8K0V5KzgRvnOjRV5j2i7FcTu/Z1CDnbjhJTrth5WX8C', 1, 0, '252ffb477b2dc3fbeb79f87fbb4382ae57a4b9599194876f5eeecf63d0b05826', NULL, NULL),
(57, 'Abdelekbir', 'Faouzi', '1991-07-23', 654215467, 'Paris', 'Abdelekbirfaouzi@gmail.com', '$2b$10$Dq5CzDlaTTC4Y10jRuzTB.NcLl6QgBr5c/LRjxozvPdmf/Y42O83C', 1, 0, 'ea9ba08b1a5cae6bc1ab227abe9af6ad2991223236bf94e6bc7850a302869c4a', NULL, NULL),
(58, 'doha', 'sahi', '2005-04-12', 687739315, 'casablanca', 'dohasahi@gmail.com', '$2b$10$6ASilOZePQL0tk5x9rCaDuytzg90JT78.FwE6sIzw0nvJCdHIe4J2', 1, 0, 'bfb9f20ee9948c32b86a58a1c8a5beca2b918c4a2b4c322dc246dd0d40b804ef', NULL, NULL),
(59, 'doha', 'sahi', '2005-03-12', 687739315, 'casablanca', 'dohasahi1@gmail.com', '$2b$10$TMfcikMu9vLWq.GxlwSH2.vwQzfxIt2J1x81ZtYJ/7.Xu/RCESnku', 1, 0, 'e5f2208c47f24c4bcfce57fbb928e1ceffcd60573c26e9c6dd2d77649ac2e2d4', NULL, NULL),
(62, 'aya', 'chahrani', '2025-01-08', 690018064, 'casablanca', 'chahraniaya2@gmail.com', '$2b$10$GE.OZDf7ZFKcjxZC.peKmenQLUJ151BXf8xIE1iiNvjqqkrMmKEkm', 1, 0, '1c5cd2a504c8d4fcaaaa289a42fec456091671369ce5414d7acf8b5e2c9714a1', NULL, NULL);

-- --------------------------------------------------------

--
-- Structure de la table `vote`
--

CREATE TABLE `vote` (
  `id_vote` int(255) NOT NULL,
  `id_option` int(11) NOT NULL,
  `id_user` int(11) NOT NULL,
  `id_sondage` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `vote`
--

INSERT INTO `vote` (`id_vote`, `id_option`, `id_user`, `id_sondage`) VALUES
(17, 59, 57, 44),
(18, 58, 53, 44),
(19, 77, 56, 50),
(20, 74, 56, 49),
(21, 70, 56, 48),
(22, 64, 56, 46),
(23, 57, 46, 44),
(24, 63, 46, 46),
(25, 71, 46, 48),
(26, 75, 46, 49),
(27, 77, 46, 50),
(28, 69, 53, 48),
(29, 76, 53, 50),
(30, 73, 53, 49),
(31, 58, 59, 44),
(32, 64, 59, 46),
(33, 72, 59, 48),
(34, 75, 59, 49),
(35, 77, 59, 50),
(36, 57, 60, 44),
(37, 71, 60, 48),
(38, 77, 61, 50),
(39, 58, 61, 44);

--
-- Index pour les tables déchargées
--

--
-- Index pour la table `options`
--
ALTER TABLE `options`
  ADD PRIMARY KEY (`id_option`),
  ADD KEY `fk_sondage_id` (`id_sondage`);

--
-- Index pour la table `sondage`
--
ALTER TABLE `sondage`
  ADD PRIMARY KEY (`id_sondage`),
  ADD KEY `fk_user_id` (`id_user`) USING BTREE;

--
-- Index pour la table `user`
--
ALTER TABLE `user`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `vote`
--
ALTER TABLE `vote`
  ADD PRIMARY KEY (`id_vote`),
  ADD KEY `fk_option_id` (`id_option`),
  ADD KEY `fk_user_id_op` (`id_user`),
  ADD KEY `fk_sondage_id_op` (`id_sondage`);

--
-- AUTO_INCREMENT pour les tables déchargées
--

--
-- AUTO_INCREMENT pour la table `options`
--
ALTER TABLE `options`
  MODIFY `id_option` int(255) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=80;

--
-- AUTO_INCREMENT pour la table `sondage`
--
ALTER TABLE `sondage`
  MODIFY `id_sondage` int(255) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=52;

--
-- AUTO_INCREMENT pour la table `user`
--
ALTER TABLE `user`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=63;

--
-- AUTO_INCREMENT pour la table `vote`
--
ALTER TABLE `vote`
  MODIFY `id_vote` int(255) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=40;

--
-- Contraintes pour les tables déchargées
--

--
-- Contraintes pour la table `options`
--
ALTER TABLE `options`
  ADD CONSTRAINT `fk_sondage_id` FOREIGN KEY (`id_sondage`) REFERENCES `sondage` (`id_sondage`);

--
-- Contraintes pour la table `sondage`
--
ALTER TABLE `sondage`
  ADD CONSTRAINT `fk_user_id` FOREIGN KEY (`id_user`) REFERENCES `user` (`id`);

--
-- Contraintes pour la table `vote`
--
ALTER TABLE `vote`
  ADD CONSTRAINT `fk_option_id` FOREIGN KEY (`id_option`) REFERENCES `options` (`id_option`),
  ADD CONSTRAINT `fk_sondage_id_op` FOREIGN KEY (`id_sondage`) REFERENCES `sondage` (`id_sondage`),
  ADD CONSTRAINT `fk_user_id_op` FOREIGN KEY (`id_user`) REFERENCES `user` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
