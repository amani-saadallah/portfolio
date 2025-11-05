# 📖 Guide d'Installation et d'Utilisation

## Portfolio Moderne - Amani Saadallah

Ce guide vous aidera à installer, personnaliser et déployer votre portfolio professionnel.

---

## 📋 Prérequis

- Navigateur web moderne (Chrome, Firefox, Safari, Edge)
- Éditeur de code (VS Code recommandé)
- Serveur web local (optionnel pour le développement)
- Git (optionnel pour le déploiement)

---

## 🚀 Installation Rapide

### 1. Téléchargement

```bash
# Cloner le repository
git clone https://github.com/amani-saadallah/portfolio.git

# Accéder au dossier
cd portfolio
```

### 2. Structure du Projet

```
portfolio/
├── index.html              # Page principale
├── manifest.json           # Configuration PWA
├── README.md              # Documentation générale
├── INTERACTIONS.md        # Documentation des interactions
├── css/
│   ├── style.css          # Styles de base Bootstrap
│   ├── modern-style.css   # Styles modernes personnalisés
│   ├── projects.css       # Styles des projets
│   ├── skills.css         # Styles des compétences
│   ├── interactions.css   # Styles des interactions
│   ├── responsive.css     # Responsive design
│   └── performance.css    # Optimisations
├── js/
│   ├── main.js            # Scripts principaux
│   ├── modern-portfolio.js # Scripts modernes
│   └── interactions.js    # Interactions uniques
├── img/
│   ├── profile.png        # Photo de profil
│   ├── about.jpg          # Image À propos
│   └── ...                # Autres images
├── cv/
│   └── *.pdf              # CV téléchargeable
└── lib/                   # Bibliothèques externes
```

### 3. Ouverture

#### Méthode Simple
Double-cliquez sur `index.html` pour l'ouvrir dans votre navigateur.

#### Avec Serveur Local (Recommandé)

**Option A : VS Code Live Server**
```bash
# Installer l'extension Live Server dans VS Code
# Puis clic droit sur index.html > Open with Live Server
```

**Option B : Python**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Ouvrir http://localhost:8000
```

**Option C : Node.js**
```bash
# Installer http-server globalement
npm install -g http-server

# Lancer le serveur
http-server -p 8000

# Ouvrir http://localhost:8000
```

---

## 🎨 Personnalisation

### 1. Informations Personnelles

#### Dans `index.html`

**Navbar et Titres**
```html
<!-- Ligne 5 -->
<title>Votre Nom - Votre Titre</title>

<!-- Ligne 7 -->
<meta content="Vos mots-clés" name="keywords" />
```

**Section Hero**
```html
<!-- Ligne 186 -->
<h1 class="hero-name">
    Votre <span class="hero-name-highlight">Nom</span>
</h1>

<!-- Ligne 191 -->
<span class="hero-typed-text" data-texts="Titre 1|Titre 2|Titre 3"></span>
```

**Footer**
```html
<!-- Ligne 1179 -->
<h4 class="text-white mb-4">Votre Nom</h4>
```

### 2. Couleurs du Portfolio

#### Dans `css/modern-style.css`

```css
:root {
    /* Couleurs principales */
    --primary-color: #0f172a;      /* Bleu nuit */
    --secondary-color: #06b6d4;    /* Turquoise */
    --accent-color: #3b82f6;       /* Bleu électrique */
    --success-color: #10b981;      /* Vert */
    --warning-color: #f59e0b;      /* Orange */
    --danger-color: #ef4444;       /* Rouge */
    
    /* Personnalisez selon vos préférences */
    --primary-color: #VOTRE-COULEUR;
}
```

### 3. Images et Médias

#### Photos à Remplacer

| Fichier | Usage | Dimensions Recommandées |
|---------|-------|------------------------|
| `img/profile.png` | Photo de profil | 800x800px (carré) |
| `img/about.jpg` | Section À propos | 1200x800px |
| `img/fav.png` | Favicon | 512x512px |

#### Comment Remplacer

1. Placez vos nouvelles images dans le dossier `img/`
2. Gardez les mêmes noms de fichiers
3. Ou modifiez les références dans `index.html`

```html
<!-- Exemple -->
<img src="img/votre-photo.png" alt="Votre Nom" />
```

### 4. CV Téléchargeable

1. Placez votre CV PDF dans le dossier `cv/`
2. Mettez à jour le lien dans `index.html` :

```html
<!-- Ligne 206 -->
<a href="cv/votre-cv.pdf" download="Votre_Nom_CV.pdf">
```

### 5. Réseaux Sociaux

#### Dans la Section Hero (ligne 165)

```html
<a href="https://linkedin.com/in/votre-profil" class="hero-social-link">
    <i class="fab fa-linkedin-in"></i>
</a>
<a href="https://github.com/votre-username" class="hero-social-link">
    <i class="fab fa-github"></i>
</a>
```

#### Dans le Footer (ligne 1189)

```html
<a href="https://www.facebook.com/votre-profil" class="btn btn-light">
    <i class="fab fa-facebook-f"></i>
</a>
```

---

## 💻 Modification du Contenu

### Section À Propos

```html
<!-- Ligne 264 -->
<p class="lead mb-4">
    Votre présentation professionnelle...
</p>
```

### Compétences

#### Ajouter une Compétence

```html
<div class="skill-item" data-animate="fade-up">
    <div class="skill-info">
        <span class="skill-name">Nom de la Compétence</span>
        <span class="skill-percentage">85%</span>
    </div>
    <div class="skill-bar">
        <div class="skill-progress" data-progress="85"></div>
    </div>
</div>
```

### Projets

#### Ajouter un Projet

```html
<div class="project-card" data-category="web">
    <div class="project-image">
        <img src="img/votre-projet.jpg" alt="Nom du Projet" />
        <div class="project-overlay">
            <h3>Titre du Projet</h3>
            <p>Description courte</p>
            <div class="project-links">
                <a href="lien-demo.com" class="btn-modern">
                    <i class="fas fa-eye mr-2"></i>Démo
                </a>
                <a href="github.com" class="btn-modern">
                    <i class="fab fa-github mr-2"></i>Code
                </a>
            </div>
        </div>
    </div>
    <div class="project-content">
        <h4>Titre du Projet</h4>
        <p>Description détaillée...</p>
        <div class="project-tech">
            <span class="tech-badge">HTML</span>
            <span class="tech-badge">CSS</span>
            <span class="tech-badge">JavaScript</span>
        </div>
    </div>
</div>
```

---

## 🔧 Configuration Avancée

### Désactiver le Curseur Personnalisé

Dans `js/interactions.js`, commentez la ligne :

```javascript
// cursor.init();
```

### Modifier la Vitesse des Animations

Dans `css/modern-style.css` :

```css
:root {
    --transition-fast: 0.2s;      /* Par défaut 0.2s */
    --transition-base: 0.3s;      /* Par défaut 0.3s */
    --transition-slow: 0.5s;      /* Par défaut 0.5s */
}
```

### Changer les Textes de l'Effet de Frappe

Dans `index.html`, ligne 191 :

```html
<span class="hero-typed-text" 
      data-texts="Texte 1|Texte 2|Texte 3|Texte 4"></span>
```

### Personnaliser le Loader

Dans `css/interactions.css` :

```css
.loader-spinner {
    width: 60px;           /* Taille */
    height: 60px;
    border: 4px solid ...; /* Épaisseur */
}
```

---

## 📱 Test de Responsive Design

### Outils de Test

1. **Chrome DevTools** : F12 > Device Toolbar (Ctrl+Shift+M)
2. **Firefox Responsive Design Mode** : Ctrl+Shift+M
3. **Safari Web Inspector** : Cmd+Option+I

### Breakpoints à Tester

- 📱 Mobile : 320px, 375px, 414px
- 📱 Tablet : 768px, 1024px
- 💻 Desktop : 1280px, 1440px, 1920px

---

## 🚀 Déploiement

### Option 1 : GitHub Pages

```bash
# 1. Créer un repository sur GitHub
# 2. Pousser votre code
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/username/portfolio.git
git push -u origin main

# 3. Activer GitHub Pages dans Settings > Pages
# 4. Choisir la branche main et dossier root
```

Votre site sera disponible à : `https://username.github.io/portfolio/`

### Option 2 : Netlify

1. Créer un compte sur [Netlify](https://netlify.com)
2. Glisser-déposer le dossier du projet
3. Le site est en ligne en quelques secondes !

### Option 3 : Vercel

```bash
# Installer Vercel CLI
npm install -g vercel

# Déployer
cd portfolio
vercel

# Suivre les instructions
```

### Option 4 : Hébergement Traditionnel

1. Compresser tous les fichiers en ZIP
2. Se connecter à votre hébergeur (FTP)
3. Extraire les fichiers dans `public_html` ou `www`
4. Accéder via votre nom de domaine

---

## ⚡ Optimisations

### Minification

**CSS**
```bash
# Installer clean-css-cli
npm install -g clean-css-cli

# Minifier tous les CSS
cleancss -o css/style.min.css css/*.css
```

**JavaScript**
```bash
# Installer terser
npm install -g terser

# Minifier le JS
terser js/interactions.js -o js/interactions.min.js
```

### Compression d'Images

Utilisez [TinyPNG](https://tinypng.com) pour compresser vos images sans perte de qualité.

### PWA (Progressive Web App)

Le fichier `manifest.json` est déjà configuré. Pour une PWA complète :

1. Créer un Service Worker
2. Générer des icônes pour toutes les tailles
3. Tester avec Lighthouse

---

## 🐛 Résolution de Problèmes

### Le curseur personnalisé ne fonctionne pas
- Vérifiez que `interactions.js` est bien chargé
- Ouvrez la console (F12) pour voir les erreurs
- Désactivez les bloqueurs de scripts

### Les animations ne se déclenchent pas
- Ajoutez l'attribut `data-animate` sur vos éléments
- Vérifiez que JavaScript est activé

### Les images ne s'affichent pas
- Vérifiez les chemins dans le code
- Assurez-vous que les images existent dans le dossier `img/`

### Le formulaire de contact ne fonctionne pas
- Le formulaire nécessite un backend (PHP, Node.js)
- Utilisez FormSpree ou EmailJS pour une solution simple

---

## 📊 Analytics

### Google Analytics

Ajoutez avant `</head>` dans `index.html` :

```html
<!-- Global site tag (gtag.js) - Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

---

## 🔐 SEO

### Checklist SEO

- ✅ Balises meta (title, description)
- ✅ Open Graph pour les réseaux sociaux
- ✅ Structure sémantique HTML5
- ✅ Attributs alt sur les images
- ✅ Fichier sitemap.xml (à créer)
- ✅ Fichier robots.txt (à créer)

### Créer sitemap.xml

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://votre-domaine.com/</loc>
    <lastmod>2024-01-01</lastmod>
    <priority>1.0</priority>
  </url>
</urlset>
```

---

## 📞 Support

Pour toute question ou problème :

- 📧 Email : amani.saadallah@gmail.com
- 🐛 Issues : [GitHub Issues](https://github.com/amani-saadallah/portfolio/issues)
- 💬 Discussions : [GitHub Discussions](https://github.com/amani-saadallah/portfolio/discussions)

---

## 📝 Licence

© 2024 Amani Saadallah. Tous droits réservés.

Ce portfolio est fourni à titre éducatif. Vous pouvez l'utiliser comme base pour votre propre portfolio en modifiant le contenu et les informations personnelles.

---

## 🎉 Remerciements

- [Bootstrap](https://getbootstrap.com) - Framework CSS
- [Font Awesome](https://fontawesome.com) - Icônes
- [Google Fonts](https://fonts.google.com) - Polices
- [Typed.js](https://github.com/mattboldt/typed.js) - Effet de frappe

---

**Bonne chance avec votre portfolio ! 🚀**