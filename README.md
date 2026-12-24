# OBS FILM LAB — Phase 1 (Fondation)

**Éditeur :** OWEN BOOMS STUDIO (OBS)  
**Nature :** Laboratoire local de traitement vidéo et simulation argentique (PWA iPhone)  
**Confidentialité :** Traitement 100 % local, zéro serveur média, zéro dépendance payante, zéro CDN externe.

## Structure du projet

```text
obs-film-lab/
├── index.html                  # Point d'entrée PWA
├── manifest.webmanifest        # Manifest d'installation iOS / Safari
├── sw.js                       # Service Worker (cache hors-ligne complet)
├── css/styles.css              # Design system sombre 100 % local
├── assets/icons/               # Icônes PWA (SVG + PNG 180 / 192 / 512)
├── src/
│   ├── main.js                 # Initialisation GPU, IndexedDB, UI et SW
│   ├── media/
│   │   ├── isoBmffParser.js    # Analyseur MP4/MOV par tranches (file.slice)
│   │   └── capabilityProbe.js  # Sonde réelle WebGPU, WebCodecs, OPFS, Audio
│   ├── gpu/gpuEngine.js        # Socle moteur GPU (WebGPU + repli WebGL2)
│   ├── storage/projectStore.js # Base locale IndexedDB + sauvegarde 7 jours
│   ├── projects/projectModel.js# Modèle de projet non-destructif (JSON)
│   ├── ui/                     # Composants UI sécurisés & contrôleur
│   ├── color/                  # Contrat Phase 4 (Colorimétrie)
│   ├── film/                   # Contrat Phase 5 (Film Stocks / Dev / Print)
│   ├── effects/                # Contrat Phase 6 (Grain / Halation / Bloom)
│   ├── audio/                  # Contrat Phase 3 (Audio synchronisé)
│   └── export/                 # Contrat Phase 3 (Export & muxage MP4)
└── docs/
    ├── INSTALLATION_WINDOWS.md # Guide d'installation et lancement sur Windows
    └── TEST_IPHONE.md          # Guide de test réel sur iPhone Safari (PWA)
```

## Documentation rapide

- **Lancer sur PC Windows & pousser sur GitHub privé :** voir `docs/INSTALLATION_WINDOWS.md`
- **Installer et tester sur votre iPhone (Safari PWA) :** voir `docs/TEST_IPHONE.md`
