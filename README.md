# Capitão Levi e a Pirata Aurora

### A Busca pelo Ventilador Dourado dos Sete Mares

Aventura pirata para crianças que usa a câmera do celular. Levi e Aurora procuram pela casa objetos de cores sorteadas, respondem enigmas e enfrentam desafios em duas histórias. Cada viagem sorteia cores, desafios e surpresas diferentes.

**Aventuras**

1. **A Busca pelo Ventilador Dourado dos Sete Mares**: o polvo gigante, os Macacos Piratas, o tubarão de três cabeças e o dragão Guardião dos Ventos.
2. **O Mistério da Ilha dos Dinossauros**: um mapa que cai do céu, o Braquiossauro, o bebê T-Rex que perdeu o ovo, o Guardião Dourado e o Diamante do Poder.

A aventura é escolhida na capa. Cada baú de salvamento guarda em qual aventura e em qual capítulo o jogador parou.

---

## Publicar no GitHub Pages (pelo navegador, sem programar)

1. Entre em **github.com** e clique em **New repository**.
   - Nome sugerido: `levi-aurora`
   - Marque **Public**. Para usar o GitHub Pages de graça, o repositório precisa ser público (veja "Privacidade" abaixo).
   - Clique em **Create repository**.
2. Na página do repositório, clique em **uploading an existing file**.
3. Abra a pasta `levi-aurora` no computador, selecione **tudo o que está dentro dela** (`index.html`, `manifest.webmanifest`, `sw.js`, `robots.txt`, `README.md` e as pastas `img` e `icons`) e arraste para a página.
   - Os arquivos precisam ficar na raiz do repositório, e não dentro de uma pasta `levi-aurora`.
4. Clique em **Commit changes**.
5. Vá em **Settings → Pages**.
   - Em **Source**, escolha **Deploy from a branch**.
   - Em **Branch**, escolha **main** e a pasta **/ (root)**. Clique em **Save**.
6. Espere de 1 a 3 minutos e recarregue a página. O endereço do jogo vai aparecer no topo, por exemplo:
   `https://SEU-USUARIO.github.io/levi-aurora/`

## Jogar no celular

1. Abra o endereço no **Chrome** (Android) ou no **Safari** (iPhone).
2. Toque em **Começar a aventura** e permita o acesso à **câmera** quando o navegador perguntar.
3. Para ter um ícone de app na tela inicial:
   - **iPhone:** botão Compartilhar → **Adicionar à Tela de Início**.
   - **Android:** menu ⋮ → **Adicionar à tela inicial** ou **Instalar app**.
4. Depois da primeira visita, o jogo funciona mesmo sem internet. Só as fontes e as vozes podem depender da conexão.

## Antes de jogar (Área dos pais)

Na capa, toque em **Área dos pais** e segure o botão por 2 segundos. Lá você pode:

- **Escrever a pista do tesouro de verdade**, que aparece no final.
- **Ajustar a dificuldade.** Para crianças de 2 a 4 anos, use "Bem fácil".
- **Escolher a voz do Levi e da Aurora** e deixá-las mais agudas, como voz de criança. Teste com o botão "Ouvir".

Espalhe pela casa objetos de várias cores: vermelho, laranja, amarelo, verde, azul, roxo, rosa e marrom.

## Salvar o progresso

- Na capa, toque em **Aventuras salvas**. São 3 baús, cada um com um nome (por exemplo, um para cada criança).
- O progresso é salvo sozinho ao fim de cada capítulo. No mapa, o botão **Salvar aventura** salva na hora.
- Para trocar de celular, use **Código de backup**: gere o código no celular antigo e carregue no novo.

## Tempo para encontrar a cor

Cada busca pela casa tem **20 segundos**. A criança precisa achar a cor pedida e tirar a foto antes do tempo acabar.

- Se a foto não tiver a cor certa, o tempo continua correndo e dá para tentar outra foto.
- Nos últimos 5 segundos, o relógio fica vermelho e os números aparecem grandes na tela.
- Se o tempo acabar, o desafio falha e é preciso tentar de novo.
- Na **Área dos pais** dá para mudar para 30, 45 ou 60 segundos, ou jogar sem limite.

## Privacidade

O site fica **público**: qualquer pessoa com o link consegue ver as fotos das crianças. O jogo já pede aos buscadores para não indexar a página, mas isso não impede o acesso de quem tem o endereço. Recomendações:

- Compartilhe o link só com a família.
- Se preferir um repositório **privado**, o GitHub Pages exige um plano pago (GitHub Pro). Outra opção é trocar as imagens da pasta `img/` por desenhos, mantendo os mesmos nomes de arquivo.

As fotos tiradas durante o jogo **não saem do celular**. A análise de cores acontece no próprio aparelho.

## Atualizar o jogo depois

1. Envie os arquivos novos pelo mesmo caminho (**Add file → Upload files**) e confirme.
2. No arquivo `sw.js`, troque o número da versão (`levi-aurora-v2` → `levi-aurora-v3`) (e assim por diante). Sem isso, o celular continua usando a versão antiga guardada.

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `index.html` | O jogo inteiro: história, desafios, câmera, vozes e música |
| `img/` | Ilustrações do Levi e da Aurora |
| `icons/` | Ícone do app na tela inicial |
| `manifest.webmanifest` | Permite instalar o jogo como app |
| `sw.js` | Guarda o jogo no celular para funcionar offline |
| `robots.txt` | Pede aos buscadores para não indexar |
