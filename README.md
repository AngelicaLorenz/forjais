# Forjais · Móveis Industriais sob Medida

Projeto completo e backup do site institucional da **Forjais** (fabricação própria de móveis estilo industrial em aço e madeira na Rua Indaial, Timbó · SC).

## Estrutura

- `site/` — Site estático pronto para publicação (`index.html`, `estilo.css`, `config.js`, `app.js`, `catalogo.js`, `seletores.js` e mídia otimizada em WebP).
- `fonte/` — Vídeo de abertura preparado (`abertura.mp4`), pôster e quadros de conferência.
- `assets/` — Acervo original de imagens e vídeo fornecidos para o projeto.
- `brief.json` — Briefing estruturado e direção do projeto.

## Como rodar localmente

```powershell
cd site
python -m http.server 4173
```

Acesse `http://localhost:4173` no navegador.
