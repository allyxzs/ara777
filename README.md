# ARA 777 · Preview Environments

![demo da vitrine de loja](assets/demo.gif)

<img src="assets/logo.svg" width="120" alt="logo do ARA 777: manequim na vitrine com etiqueta de PR">

> **Cada PR ganha sua vitrine: manequim vestido, etiqueta com o número e luz acesa até expirar.**

Organizador local de ambientes de prévia por PR: cada PR vira um **manequim
na vitrine da loja** — toldo listrado, vidro, etiqueta de preço com o número
do PR e cor pelo estado. Gera a URL fictícia local da prévia, acompanha o
status do build, os comentários de revisão e a expiração, e calcula a
prontidão da vitrine para a revisão acontecer.

## O que faz

- **URL de prévia por PR**: `http://pr-<número>.preview.localhost:7770/`
  (fictícia e local — nenhum site real é publicado).
- **Estados**: `pronta`, `buildando` (inclui fila), `falhou`, `expirando`
  (≤ 6h para apagar) e `expirada` — com a próxima ação de cada uma.
- **Prontidão 0–100** da vitrine, comentários de revisão abertos e veredito.
- Lista ordenada para ação: build quebrado e vitrine apagada primeiro.
- CLI com código de saída 2 quando há build falhado, API JSON e página
  interativa — tudo **só em 127.0.0.1:7770**, sem rede, sem CDN, sem
  telemetria. TypeScript no Node 22+ (type stripping), zero dependências.

## Demo conferida

```text
$ ./bin/ara777 demo
ARA 777 · Preview Environments — vitrine de demonstração
Vitrine de prévias · referência 2026-12-16T01:45:00-03:00
Prévias: 8 (2 prontas, 2 buildando, 1 falharam, 2 expirando, 1 expiradas) · prontidão 53/100
Comentários de revisão abertos: 22
Veredito: há manequim caído na vitrine: build quebrado trava a revisão

  [FALHOU   ] PR #399 Busca v2 (julia, 22 commits, 2 comentários)
              http://pr-399.preview.localhost:7770/ · expira em 32,3h
              → consertar o build: manequim caído não vende revisão
  [EXPIRADA ] PR #391 Atualiza dependências (pedro, 3 commits, 1 comentários)
              http://pr-391.preview.localhost:7770/ · expira em -64,7h
              → vitrine apagada: reconstruir se o PR ainda precisa de revisão
  [EXPIRANDO] PR #402 Exportar CSV (julia, 11 commits, 5 comentários)
              http://pr-402.preview.localhost:7770/ · expira em 4,0h
              → revisar hoje ou renovar a expiração: a vitrine apaga em horas
  [EXPIRANDO] PR #408 Login no Safari (rafael, 9 commits, 7 comentários)
              http://pr-408.preview.localhost:7770/ · expira em 2,3h
              → revisar hoje ou renovar a expiração: a vitrine apaga em horas
  [BUILDANDO] PR #410 Cache da home (marina, 2 commits, 0 comentários)
              http://pr-410.preview.localhost:7770/ · expira em 47,9h
              → aguardar o build e avisar os revisores quando acender
  [BUILDANDO] PR #415 Onboarding novo (lucas, 5 commits, 0 comentários)
              http://pr-415.preview.localhost:7770/ · expira em 47,8h
              → aguardar o build e avisar os revisores quando acender
  [PRONTA   ] PR #412 Checkout com Pix (marina, 14 commits, 3 comentários)
              http://pr-412.preview.localhost:7770/ · expira em 62,3h
              → compartilhar a URL com os revisores
  [PRONTA   ] PR #417 Página de preços (ana, 8 commits, 4 comentários)
              http://pr-417.preview.localhost:7770/ · expira em 90,3h
              → compartilhar a URL com os revisores
```

![print da vitrine com manequins](assets/print.png)

![gráfico da vitrine](assets/grafico.svg)

## Como rodar

Pré-requisito: Node 22.18+. Nenhuma dependência é baixada.

```bash
./bin/ara777 demo                            # vitrine de demonstração
./bin/ara777 analisar exemplo/previews.json  # analisa o seu JSON
./bin/ara777 analisar exemplo/previews.json --json
./bin/ara777 grafico > assets/grafico.svg    # regenera o gráfico (determinístico)
./bin/ara777 serve                           # vitrine em http://127.0.0.1:7770/
make check                                   # testes + gráfico byte a byte + demo
```

Formato do JSON de entrada:

```json
{"referencia": "2026-12-16T01:45:00-03:00", "previews": [
  {"pr": 412, "titulo": "Checkout com Pix", "branch": "feat/checkout-pix",
   "autor": "marina", "statusBuild": "pronto",
   "criadoEm": "2026-12-15T16:00:00-03:00", "expiraEm": "2026-12-18T16:00:00-03:00",
   "comentarios": 3, "commits": 14}]}
```

`statusBuild` aceita `pronto`, `buildando`, `fila` e `falhou`.

## API local

| Rota | Método | Resposta |
|---|---|---|
| `/api/health` | GET | `{"ok":true,"agente":"ara777","nome":"Preview Environments","porta":7770}` |
| `/api/demo` | GET | resumo da vitrine de demonstração em JSON |
| `/api/analisar` | POST | corpo = JSON de prévias; devolve o resumo (400 se inválido) |
| `/` | GET | página da vitrine |

## Testes

```bash
node --test tests/*.test.ts   # 6 testes: núcleo, classificação, gráfico e HTTP
```

## Privacidade

100% local e privado: o servidor escuta apenas em `127.0.0.1:7770`, nada é
enviado para a nuvem, não há contas, CDN nem telemetria. As URLs de prévia
são fictícias (`.preview.localhost`) e os dados de demonstração são fixos.

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).
