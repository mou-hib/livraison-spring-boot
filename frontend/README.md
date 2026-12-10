# Frontend Angular — Plateforme de livraison (DS2)

**Groupe :** Mouhib Mejri, Chedli Khammar, Alaeddine Khalledi, Aziz Zaafrani

Interface Angular qui consomme l'API REST Spring Boot du DS1 (dossier racine de ce dépôt).

## 1. Contexte métier

Une plateforme de livraison (type épicerie en ligne) :

- un **catalogue** de **produits** (prix, stock) rangés dans des **catégories** ;
- des **clients** qui passent des **commandes** (une commande = plusieurs lignes produit + quantité) ;
- des **livreurs**, chacun avec un **véhicule** (vélo, moto, voiture), qui prennent en charge les commandes.

Cycle de vie d'une commande (règles du backend, reprises dans l'interface) :

```
EN_ATTENTE --(assigner un livreur)--> EN_COURS --(livrer)--> LIVREE
     \                                   /
      \------------(annuler)------------/------> ANNULEE
```

- À la création, le stock des produits diminue et le prix unitaire est copié.
- Seule l'adresse d'une commande `EN_ATTENTE` peut être modifiée.
- Annuler remet les produits en stock et libère le livreur.
- Seule une commande `LIVREE` ou `ANNULEE` peut être supprimée.

## 2. Technologies

- Angular 21 (composants standalone), TypeScript, HTML / CSS
- Bootstrap 5 (mise en page, comme dans le chapitre 5)
- `HttpClient` pour la liaison avec le backend
- Formulaires réactifs (`FormBuilder`, `FormGroup`, `Validators`, `FormArray`)

## 3. Structure du projet

```
proxy.conf.json                     redirige /api vers le backend (port 8080)
src/
├─ environments/environment.ts      URL de l'API (/api)
└─ app/
   ├─ components/
   │  ├─ home/                       page d'accueil
   │  ├─ categorie-list | categorie-form | categorie-details
   │  ├─ produit-list   | produit-form   | produit-details
   │  ├─ client-list    | client-form    | client-details
   │  ├─ vehicule-list  | vehicule-form  | vehicule-details
   │  ├─ livreur-list   | livreur-form   | livreur-details
   │  ├─ commande-list  | commande-form  | commande-details
   │  ├─ alert-message/              enfant réutilisable : message succès / erreur
   │  ├─ confirm-delete/             enfant réutilisable : bouton "Supprimer" + confirmation
   │  └─ statut-badge/               enfant réutilisable : badge coloré du statut d'une commande
   ├─ model/                         une interface TypeScript par entité Java
   │  └─ categorie.ts, produit.ts, client.ts, vehicule.ts, livreur.ts, commande.ts
   ├─ service/                       un service HttpClient par entité
   │  ├─ categorie.service.ts, produit.service.ts, client.service.ts, ...
   │  └─ error-message.ts            transforme une erreur HTTP en message lisible
   ├─ pipe/statut-label.pipe.ts      pipe personnalisé
   ├─ app.routes.ts                  toutes les routes
   ├─ app.config.ts                  Router + HttpClient
   └─ app.ts / app.html              barre de navigation + <router-outlet>
```

## 4. Routes Angular

Le même schéma est utilisé pour les 6 entités (`categories`, `produits`, `clients`, `vehicules`, `livreurs`, `commandes`) :

| Route                     | Composant              | Vue          |
|---------------------------|------------------------|--------------|
| `/`                       | `HomeComponent`        | Accueil      |
| `/produits`               | `ProduitListComponent` | Liste        |
| `/produits/new`           | `ProduitFormComponent` | Ajout        |
| `/produits/:id`           | `ProduitDetailsComponent` | Détails   |
| `/produits/:id/edit`      | `ProduitFormComponent` | Modification |
| `**`                      | redirection vers `/`   | URL inconnue |

Le même composant `xxx-form` sert à l'ajout et à la modification : s'il y a un `:id` dans l'URL, il charge l'objet et passe en mode modification.

## 5. Correspondance avec le backend (DS1)

| Entité    | Service Angular     | Endpoints utilisés |
|-----------|---------------------|--------------------|
| Categorie | `CategorieService`  | `GET/POST /api/categories`, `GET/PUT/DELETE /api/categories/{id}` |
| Produit   | `ProduitService`    | CRUD `/api/produits` + `GET /api/produits/stock-faible?seuil=5` + `GET /api/produits/categorie/{nom}` |
| Client    | `ClientService`     | CRUD `/api/clients` + `GET /api/clients/{id}/commandes` + `GET /api/clients/{id}/total-depense` |
| Vehicule  | `VehiculeService`   | CRUD `/api/vehicules` |
| Livreur   | `LivreurService`    | CRUD `/api/livreurs` + `GET /api/livreurs/disponibles` |
| Commande  | `CommandeService`   | CRUD `/api/commandes` + `GET /api/commandes/statut/{statut}` + `PUT /api/commandes/{id}/assigner/{livreurId}`, `/livrer`, `/annuler` |

Les interfaces de `model/` ont exactement les mêmes champs et types que les entités Java
(`Long`/`int`/`double` → `number`, `String` → `string`, `boolean` → `boolean`, `LocalDateTime` → `string` ISO,
enums → types union `'VELO' | 'MOTO' | 'VOITURE'` et `'EN_ATTENTE' | 'EN_COURS' | 'LIVREE' | 'ANNULEE'`).
Les relations sont envoyées par id, comme le backend l'attend : `"client": { "id": 1 }`, `"categories": [{ "id": 1 }]`.

## 6. Notions du cours utilisées

| Notion | Où |
|--------|----|
| Interpolation `{{ }}` | partout (ex. `{{ produit.nom }}`) |
| Property binding `[ ]` | `[routerLink]`, `[disabled]="saving"`, `[statut]="commande.statut"` |
| Event binding `( )` | `(click)="assigner()"`, `(ngSubmit)="saveProduit()"`, `(confirmed)="onDelete(produit)"` |
| Two-way binding `[( )]` | champs de recherche `[(ngModel)]="recherche"`, filtre statut, choix du livreur |
| `@if` / `@for` | toutes les listes, messages d'erreur, actions selon le statut |
| `ngClass` | couleur des lignes de stock faible, badges statut / disponibilité, alertes |
| `ngStyle` | livreur occupé affiché en transparence (`livreur-list`) |
| `@Input` | `statut-badge [statut]`, `alert-message [message] [type]`, `confirm-delete [disabled]` |
| `@Output` + `EventEmitter` | `confirm-delete (confirmed)` → le parent supprime ; `alert-message (closed)` → le parent vide le message |
| Pipes standards | `currency:'TND'`, `date:'dd/MM/yyyy HH:mm'`, `uppercase`, `lowercase` |
| Pipe personnalisé | `statutLabel` : `EN_ATTENTE` → « En attente » |
| `ngOnInit` | chaque liste / formulaire / détails charge ses données |
| `ngOnChanges` | `alert-message` : à chaque nouveau message de succès, lance un minuteur de 4 s |
| `ngOnDestroy` | `alert-message` arrête le minuteur ; `commande-form` se désabonne de `valueChanges` |
| Formulaires réactifs | `required`, `minLength`, `maxLength`, `min`, `email`, `pattern`, `FormArray` (lignes de commande) |

## 7. Gestion des erreurs HTTP

- `service/error-message.ts` lit la réponse JSON du `GlobalExceptionHandler` (`message`, `erreurs`) :
  - backend arrêté (status 0, ou 500 sans JSON renvoyé par le proxy) → « Le serveur est injoignable… » ;
  - 404 → « Ressource introuvable : … » (et le formulaire / la fiche n'est pas affiché) ;
  - 400 / 409 → message du backend (ex. « Stock insuffisant… », « Un client avec cet email existe deja »).
- Ajout / modification : en cas d'erreur on reste sur le formulaire, les données saisies sont gardées et le bouton est réactivé.
- Suppression : la ligne n'est retirée du tableau **qu'après** la réponse OK du serveur.
- Actions sur une commande : l'écran est mis à jour uniquement avec la commande renvoyée par le serveur.

## 8. Configuration de la connexion au backend

1. Démarrer MariaDB et le backend (à la racine du dépôt) :
   ```bash
   mvn spring-boot:run
   ```
   L'API écoute sur `http://localhost:8080/api`.
2. Les services appellent une URL relative, définie dans `src/environments/environment.ts` :
   ```ts
   export const environment = { apiUrl: '/api' };
   ```
3. **Proxy de développement** (`proxy.conf.json`, branché dans `angular.json` → `serve.options.proxyConfig`) :
   ```json
   { "/api": { "target": "http://localhost:8080", "secure": false } }
   ```
   `ng serve` reçoit les appels `http://localhost:4200/api/...` et les transmet à `http://localhost:8080/api/...`.
   Le navigateur ne parle qu'à une seule adresse (même origine), donc **aucune configuration CORS n'est nécessaire
   dans le backend**. Si le backend tourne sur un autre port, il suffit de changer `target`.
4. Démarrer le frontend :
   ```bash
   cd frontend
   npm install
   ng serve
   ```
   Ouvrir `http://localhost:4200`.
