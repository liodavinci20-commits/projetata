# Mixora — vitrine de vente de fruits avec commande WhatsApp

Application web **Vue 3 + Vite** (multi-pages) qui permet à une vendeuse de proposer
ses fruits et ses **mélanges/paniers** en ligne. Le client parcourt le catalogue,
remplit son panier, puis est **redirigé vers WhatsApp** avec un message de commande
déjà rempli (fruits, quantités, total).

- ✅ **3 pages** : Accueil, Nos fruits, Contact (routeur `vue-router`)
- ✅ 100 % **responsive** (pensé d'abord pour téléphone)
- ✅ Design soigné (style *Tropiko*, police Poppins, accent orange) + **icônes Lucide**
- ✅ Fonctionne **tout de suite** avec des fruits de démonstration
- ✅ Produits gérés via **Supabase** (sans serveur à coder)
- ✅ Aucun paiement en ligne : tout se finalise sur WhatsApp

---

## 🚀 Démarrer en local

```bash
npm install      # installer les dépendances (déjà fait)
npm run dev      # lancer le site en développement
```

Ouvre ensuite l'adresse affichée (en général http://localhost:5173).

Pour générer la version de production :

```bash
npm run build    # crée le dossier dist/
npm run preview  # prévisualise la version de production
```

---

## ⚙️ Personnaliser la boutique

Ouvre **[`src/config.js`](src/config.js)** et modifie :

| Champ | Rôle |
|-------|------|
| `storeName` | Nom de la boutique affiché en haut |
| `tagline` | Petite phrase d'accroche |
| `whatsappNumber` | **Numéro WhatsApp de la vendeuse**, format international sans `+` (ex : `2376XXXXXXXX`) |
| `currency` | Devise (`XAF` = FCFA) |

> ⚠️ **Le plus important : remplace `whatsappNumber` par le vrai numéro**, sinon les
> commandes partiront vers un faux numéro.

---

## 🗄️ Brancher les vrais produits avec Supabase

Tant que les clés ne sont pas renseignées, le site affiche les fruits de démonstration
(fichier [`src/data/fruits.sample.json`](src/data/fruits.sample.json)).

### 1. Créer le projet Supabase
1. Va sur https://supabase.com → crée un compte → **New project**.
2. Dans **Project Settings → API**, copie `Project URL` et la clé `anon public`.

### 2. Renseigner les clés
Copie `.env.example` en `.env` et colle tes clés :

```env
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGci...
```

Puis relance `npm run dev`.

### 3. Créer la table des produits
Dans Supabase → **SQL Editor**, colle et exécute :

```sql
create table products (
  id          bigint generated always as identity primary key,
  name        text    not null,
  price       numeric not null,
  unit        text    default 'la pièce',
  emoji       text,
  image       text,
  description text,
  available   boolean default true,
  created_at  timestamptz default now()
);

-- Autoriser la lecture publique des produits disponibles
alter table products enable row level security;
create policy "Lecture publique" on products
  for select using (available = true);
```

### 4. Gérer les fruits (côté vendeuse)
Dans Supabase → **Table Editor → products** : la vendeuse peut **ajouter, modifier
le prix, masquer (`available = false`) ou supprimer** un fruit, le tout sans toucher
au code. Pour une photo, renseigne une URL d'image dans la colonne `image` (sinon
l'emoji s'affiche).

---

## 🌍 Mettre en ligne (gratuit)

Le site étant statique, héberge `dist/` sur **Netlify** ou **Vercel** :
1. Pousse le projet sur GitHub.
2. Connecte le dépôt à Netlify/Vercel.
3. Build command : `npm run build` — Publish directory : `dist`.
4. Ajoute les variables `VITE_SUPABASE_URL` et `VITE_SUPABASE_ANON_KEY` dans les
   réglages d'environnement de l'hébergeur.

---

## 🗂️ Structure du projet

```
src/
├── App.vue                  Layout : en-tête + page + footer + panier
├── config.js                ⚙️ Réglages de la boutique (nom, n° WhatsApp…)
├── assets/main.css          Styles + responsive
├── router/index.js          Routes : / , /fruits , /contact
├── views/
│   ├── HomeView.vue         Accueil (ce qu'on fait, mélanges, aperçu)
│   ├── FruitsView.vue       Catalogue complet
│   └── ContactView.vue      Contact + formulaire WhatsApp
├── components/
│   ├── AppHeader.vue        En-tête + navigation + bouton panier
│   ├── AppFooter.vue        Footer décoré (liens, contact, réseaux)
│   ├── ProductGrid.vue      Grille de fruits
│   ├── ProductCard.vue      Carte d'un fruit (icône Lucide ou photo)
│   ├── CartDrawer.vue       Panier + bouton "Commander sur WhatsApp"
│   └── IconWhatsapp.vue     Logo WhatsApp (SVG)
├── composables/
│   ├── useProducts.js       Charge les fruits (Supabase ou démo)
│   ├── useCart.js           Logique du panier
│   └── useUi.js             Ouverture/fermeture du panier
├── lib/supabase.js          Connexion Supabase
├── utils/
│   ├── format.js            Affichage des prix
│   └── whatsapp.js          Construction du lien wa.me
└── data/
    ├── fruits.sample.json   Fruits de démonstration
    └── mixes.js             Mélanges / paniers de fruits
```
