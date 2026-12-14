# KeyCore Tech Hub · Instagram

[Visualizar a semana no GitHub Pages](https://keycoresh.github.io/keycore-instagram/) · [Baixar Semana.html](https://raw.githubusercontent.com/KeyCoreSH/keycore-instagram/main/docs/Semana.html)

Campanha de 21 a 27 de dezembro de 2026. Menos tempo digitando o mesmo pedido. Mais tempo para quem fez o pedido.

## Como usar

Em **Calendário**, selecione um dos sete dias. Escolha Feed, Capa ou Vídeo e abra **Ver prompt**. A opção **Texto** traz o roteiro da legenda e do texto alternativo.

Em **Estilos**, compare seis interpretações de “Um pedido. Uma vez só.”. Cada cartão traz o JPG, o MP4 e os respectivos prompts. A escolha de estilo fica salva no navegador e orienta a próxima versão. A semana atual usa 06 · Órbita como referência provisória.

## Prompts na Prática

Ao abrir um prompt pelo calendário, por um cartão de estilo ou pela prévia ampliada, você verá um convite da KeyCore. **Solicitar entrada pelo WhatsApp** abre uma conversa com a mensagem pronta. Para fazer o pedido, envie a mensagem no WhatsApp. Também é possível [explorar a biblioteca de prompts](https://keycore.com.br/community/prompts).

Para continuar sem solicitar entrada, escolha **Ver prompt**. Você pode alternar entre os formatos disponíveis enquanto a janela estiver aberta. Sem internet, os links externos ficam desativados e os prompts continuam acessíveis no arquivo `Semana.html`.

Os 40 prompts são instruções para reproduzir as peças. Para aumentar a fidelidade, anexe a mídia disponível em **Baixar referência** e o logotipo adequado ao fundo. A reprodução pode variar conforme a ferramenta. Os exemplos são ilustrativos.

## Publicação

O GitHub Pages serve a pasta `docs` da branch `main`. A versão web carrega as mídias sob demanda. Para uso offline, salve `Semana.html` no dispositivo e abra o arquivo no navegador. As duas versões permitem copiar textos e baixar arquivos. A página não envia conteúdo ao Instagram.

## Manutenção

Use Node.js 22 ou posterior. A montagem não exige pacotes externos.

- Edite a interface em `src`, os textos em `src/posts.json` e as instruções em `src/directions.js`.
- Guarde os JPGs e MP4s em `docs/media`. O mapa em `src/media.json` permite reutilizar a arte de segunda-feira no estilo 06.
- Execute `node build.mjs` para atualizar os dois HTMLs.
- Execute `node build.mjs --check` e `node test.mjs` antes de enviar alterações.

Inter e Poppins acompanham as respectivas licenças em `src/fonts`. As peças e a identidade visual são da KeyCore Tech Hub.
