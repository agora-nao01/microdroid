# MicroDroid

Um micro ambiente estilo Android feito com HTML, CSS e JavaScript puro.

## Executar

Como usa módulos JavaScript e Service Worker, abra por um servidor HTTP (não por `file://`).

Exemplo com Python:
```bash
python -m http.server 8000
```
Depois acesse `http://localhost:8000`.

Também pode ser publicado no GitHub Pages.

## Persistência

- IndexedDB guarda arquivos virtuais, configurações e aplicativos instalados.
- Os dados ficam no armazenamento do navegador e sobrevivem ao fechamento da aba e reinicialização do aparelho, enquanto os dados do site não forem apagados.
- O Service Worker faz cache dos arquivos do sistema para permitir abrir a interface offline após o primeiro carregamento.

## Limitações desta versão

- O Browser usa iframe. Sites que bloqueiam incorporação não aparecem; use "Abrir em nova aba".
- O sistema de arquivos é virtual, não acessa livremente os arquivos reais do Android.
- O armazenamento é por origem/navegador, não é sincronizado automaticamente entre dispositivos.
- Esta é uma primeira versão funcional, não um sistema operacional Android real.

## Estrutura

- `core/`: núcleo, banco de dados, sistema de arquivos e janelas
- `apps/`: aplicativos
- `sw.js`: cache offline
