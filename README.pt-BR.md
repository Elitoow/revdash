# RevDash

RevDash é uma biblioteca experimental de designs históricos de painéis automotivos. A demonstração pública usa somente telemetria simulada. Não é uma ECU, firmware, painel certificado ou sistema validado em veículo.

## Conteúdo

- Sete painéis principais: OEM, HYBRID, DIGITAL, SPORT, ECO, LEG V2 e LEG V3.
- Três visões de engenharia: Diagnostics (simulada e somente leitura), Datalog (histórico visual local; exportação CSV não implementada) e Dashboard Studio (visualização somente leitura de um layout modular histórico).
- Dois protótipos históricos isolados: PAVI Dash P0.1 Standalone e Fullscreen Concept.
- Telemetria simulada compartilhada pelos painéis principais compatíveis e persistência local do painel e ajustes visuais.

As 25 composições históricas catalogadas na arqueologia não correspondem à quantidade de painéis desta versão. HIST-07, Dash Demo Orbit, foi retido porque não foi possível verificar os direitos de redistribuição de suas 29 imagens incorporadas. Sprites RUA, P0 Road, versões desktop e Android não validadas, imagens de mapas, PAVI Dash 2.0 Concept A, material Figma/Penpot, dados privados e outros componentes sem liberação foram excluídos.

## Execução local

Sirva esta pasta como arquivos estáticos. Python é opcional e serve apenas os arquivos; a aplicação não depende de backend Python.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Acesse `http://127.0.0.1:8000/`. A versão pública permanece em modo DEMO mesmo se aberta com `?mode=live`. O código público não contém endpoint ou transporte de telemetria e não se conecta a ECU, PFW Bridge ou serviços externos.

## GitHub Pages

Demonstração: [https://elitoow.github.io/revdash/](https://elitoow.github.io/revdash/).

O site usa caminhos relativos e funciona sob `/revdash/` como site estático de projeto no GitHub Pages. `.github/workflows/pages-manual.yml` contém um workflow de publicação manual, separado do CI.

## Verificações

```sh
python -m unittest discover -s tests -v
node --check gallery.js
```

A validação em navegador usa Chromium e Playwright; consulte `docs/TEST_RESULTS.md` para os resultados efetivamente obtidos. O preview Dashboard Studio não implementa adicionar/remover instrumentos, reposicionamento, edição de propriedades ou salvar/restaurar layouts.

## Proveniência, assistência por IA e licença

Segundo o proprietário, o projeto foi desenvolvido predominantemente pelo Codex sob sua orientação. Os registros disponíveis não atribuem individualmente cada linha histórica ou asset. A licença MIT deste repositório aplica-se somente ao material incluído e autorizado para redistribuição. Consulte `docs/PROVENANCE_AND_LICENSE_REVIEW.md` e `docs/FINAL_ASSET_LICENSE_REVIEW.md`; materiais retidos ou excluídos não são cobertos.

English: [README.md](README.md).

## Histórico do projeto

- **Publicação:** repositório criado em 2026-12-01.
- **Linha de origem:** Esta versão inclui um protótipo histórico isolado, o PAVI Dash P0.1. A data reportada de julho de 2026 ainda não foi verificada.
- **Último push verificado:** 2026-12-16. Estado: experimental.
- **Desenvolvimento e uso de IA:** A maior parte do código foi gerada com assistentes de IA (incluindo Codex, ChatGPT e Claude) sob a direção do autor; algumas partes foram escritas pelo autor. Não se reivindica autoria linha a linha. Contribuição do autor: requisitos, direção técnica, conhecimento do domínio, testes, avaliação de qualidade, integração e decisões.
- **Limites:** Experimental; limitações e resultados negativos estão documentados.
