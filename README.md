# KeyCore Tech Hub · Instagram

[Calendário](https://keycoresh.github.io/keycore-instagram/) · [Seis novos estilos](https://keycoresh.github.io/keycore-instagram/#novos) · [Todos os estilos](https://keycoresh.github.io/keycore-instagram/#estilos) · [Arquivo offline](https://keycoresh.github.io/keycore-instagram/Semana.html)

A campanha de 21 a 27 de dezembro de 2026 continua com sete publicações. A galeria traz 12 interpretações de “Um pedido. Uma vez só.” e 36 posts independentes, três para cada direção. Os exemplos retratam situações ilustrativas e não são relatos de clientes.

## Como usar

- Em **Calendário**, selecione o dia, a mídia e a opção **Ver prompt**. A opção **Texto** inclui a orientação para escrever a legenda e o texto alternativo.
- Em **Estilos**, compare as artes e vídeos, filtre pelas novidades e abra uma das três miniaturas de cada cartão. Cada exemplo tem texto próprio, feed, capa, vídeo e instruções de criação por formato. A galeria também reúne as 36 legendas em um TXT.
- **Escolher estilo** guarda sua preferência no navegador. Use **Copiar escolhas** para orientar a próxima versão. A referência do calendário é 06 · Órbita. Sugerimos experimentar [11 · Bobina](https://keycoresh.github.io/keycore-instagram/#estilo-11-1) para falar sobre o custo do retrabalho.
- Para compartilhar um exemplo, acrescente `#estilo-11-1` ao endereço da página. Troque 11 pelo número do estilo, com dois dígitos, e 1 pela posição do exemplo, de 1 a 3.
- Para trabalhar sem internet, baixe **Semana.html** pelo botão no fim da página. O arquivo inclui todas as mídias, as fontes e os recursos de cópia e download.

## Prompts na Prática

Antes de cada prompt há um convite. **Entrar no grupo do WhatsApp** abre o convite do Prompts na Prática. A pessoa decide no WhatsApp se quer participar. **Ver prompt** continua disponível para todos. Sem conexão, os links externos ficam desativados e as instruções de criação continuam acessíveis no arquivo portátil.

São 196 prompts na galeria e no calendário. Para aproximar o resultado da referência, anexe a mídia e o logotipo adequado ao fundo. A reprodução varia conforme a ferramenta. Não há publicação automática no Instagram.

A [biblioteca da comunidade](https://keycore.com.br/community/prompts) reúne os quatro formatos de cada exemplo em um único roteiro. Os prompts das novas peças de comparação aparecem em Estilos visuais.

## Manutenção

Use Node.js 22 ou posterior. O GitHub Pages serve a pasta `docs` da branch `main`. A montagem dispensa pacotes externos.

1. Edite a interface em `src`, os sete textos em `src/posts.json`, os exemplos em `src/examples.json` e os roteiros em `src/directions.js`.
2. Adicione a mídia em `docs/media` e registre o caminho em `src/media.json`. A comparação 06 compartilha o feed de segunda-feira. Os demais exemplos têm arquivos próprios.
3. Rode `node build.mjs`, `node test.mjs` e `node build.mjs --check` antes de enviar. A versão offline precisa caber num arquivo do GitHub.
4. Para exportar os textos de integração, rode `node community.mjs PASTA_DE_SAIDA`. Os arquivos contêm os 36 posts completos e os 12 prompts das novas comparações, com referências no Pages.

Inter e Poppins estão acompanhadas das licenças. A identidade visual e as peças são da KeyCore Tech Hub.
