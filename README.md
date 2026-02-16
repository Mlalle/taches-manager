# 🏭 Task Manager – Application MERN de gestion de production

Application web **MERN (MongoDB, Express, React, Node.js)** permettant la gestion de tâches de production entre **5 départements** avec un workflow collaboratif.

Chaque département intervient sur une même commande, avec des rôles et droits bien définis.

---

## 🎯 Objectif du projet

Centraliser et structurer le processus de fabrication textile à travers :
- la planification,
- la formulation (laboratoire & chimie),
- le suivi des matières premières,
- le contrôle qualité.

L’application fonctionne avec des **comptes fixes** (pas d’inscription via l’interface).

---

## 🧱 Stack technique

### Backend
- Node.js
- Express.js
- MongoDB (local ou Atlas)
- Mongoose
- JWT (authentification)
- bcrypt (hash des mots de passe)

### Frontend
- React
- React Router
- Axios
- CSS custom (sans framework)

---

## 👥 Départements & rôles

| Département | Rôle |
|------------|------|
| Planning | Création et publication des tâches |
| Laboratoire | Ajout de la recette |
| Chimie | Prétraitement, teinture, finissage |
| Matière première | Suivi des quantités utilisées et restantes |
| Contrôle qualité | Mise à jour du statut final + commentaires |

---

## 🔐 Authentification

- Connexion par **username + password**
- Pas de création de compte via l’interface
- Comptes créés automatiquement au démarrage (seed)

### Comptes par défaut
| Département | Username | Mot de passe |
|------------|----------|-------------|
| Planning | planning | planning123 |
| Laboratoire | laboratoire | labo123 |
| Chimie | chimie | chimie123 |
| Matière première | matiere_premiere | mp123 |
| Contrôle qualité | controle_qualite | cq123 |

⚠️ **À changer après déploiement en production**

---

## 🔄 Workflow d’une tâche

1. **Planning**
   - Crée une tâche (Draft)
   - Publie la tâche → visible pour tous

2. **Laboratoire**
   - Ajoute la recette

3. **Chimie**
   - Ajoute :
     - Prétraitement (nom + poids)
     - Produits de teinture
     - Produits de finissage

4. **Matière première**
   - Indique les quantités utilisées et restantes

5. **Contrôle qualité**
   - Met à jour le statut :
     - En attente
     - En cours
     - À modifier (commentaire obligatoire)
     - Terminer

---

## 📁 Structure du projet

