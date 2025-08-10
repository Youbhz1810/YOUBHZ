# Photostore — Next.js + Tailwind + Stripe + Sanity

Starter prêt pour un photographe : portfolio, boutique (tirages + fichiers), Stripe Checkout, Studio Sanity (/studio), panier persistant, SEO, bandeau cookies RGPD.

## Démarrage rapide (gratuit)

1) **Clés & comptes** (gratuits) :
- Vercel (hébergement)
- Sanity (CMS) → récupère `SANITY_PROJECT_ID`, crée `READ` et `WRITE` tokens
- Stripe → utilise la clé **test** `sk_test...`

2) **Installer** :
```bash
npm i
cp .env.example .env.local
# remplis .env.local
npm run dev
```

3) **Studio (CMS)** : http://localhost:3000/studio
- Ajoute quelques Photos et Produits (type `digital` ou `print` avec variantes).

4) **Paiement test** :
- Sur /cart → Checkout → paie avec `4242 4242 4242 4242`

## Déploiement Vercel
- Crée un projet, connecte ton repo GitHub, colle tes variables d'environnement, déploie.
- Configure le webhook Stripe vers `/api/stripe/webhook` et colle `STRIPE_WEBHOOK_SECRET`.

Bonne création !
