# NOVA ESTUDOS 4.3.0

Bookmarklet de apoio ao estudo com interface flutuante preta/vermelha, leitura de enunciados visíveis e tutor opcional por IA.

## O que está implementado

- Painel flutuante em Shadow DOM, com botão lateral e interface arrastável.
- Leitura de texto de exercícios visíveis em páginas compatíveis e monitoramento de alterações no DOM.
- Campo editável para colar ou corrigir o enunciado.
- Explicação passo a passo por meio da API OpenRouter (chave opcional).
- Botões para pausar/retomar a leitura, copiar a explicação e limpar os campos.
- A chave de API permanece somente na memória da aba e não é salva em localStorage.

## Instalação pelo Chrome

1. Abra o Gerenciador de favoritos e crie um novo favorito.
2. Nomeie como **NOVA ESTUDOS**.
3. No campo URL/endereço, cole exatamente o código abaixo.
4. Salve. Abra a página de estudos e toque no favorito para iniciar o NOVA.

```javascript
javascript:(()=>{const s=document.createElement('script');s.src='https://raw.githubusercontent.com/xsystemxxxx-prog/NOVA-ESTUDOS-/main/nova-estudos.js?v='+Date.now();s.onload=()=>console.log('NOVA ESTUDOS carregado');s.onerror=()=>alert('Não foi possível carregar o NOVA ESTUDOS');document.documentElement.appendChild(s)})()
```

O repositório deve permanecer público para o navegador buscar o arquivo raw sem autenticação. Em alguns navegadores móveis, pode ser necessário editar o favorito depois de criá-lo para inserir o endereço JavaScript.

## Configurar o tutor de IA

1. Abra o painel NOVA e expanda **Configurações do tutor**.
2. Informe sua chave OpenRouter.
3. Informe um identificador de modelo disponível na sua conta (o padrão é `openrouter/free`).
4. Cole uma questão ou use a leitura automática e toque em **Explicar questão com IA**.

O uso da API pode gerar custos conforme o provedor/modelo escolhido. A chave é mantida apenas na memória da aba; ao recarregar a página, será necessário informá-la novamente.

## Limitações e segurança

- A leitura automática depende de o enunciado estar visível no DOM e de seletores compatíveis com a página. Não é garantida em todos os exercícios.
- O NOVA não acessa gabaritos ocultos, não seleciona alternativas, não envia respostas, não manipula tentativas e não altera notas ou progresso.
- Uma chave de API inserida em uma página pode ser exposta por scripts ou extensões com acesso à página. Para distribuição ampla, prefira um backend/proxy próprio com gestão segura de segredos.
- O projeto não é afiliado nem endossado pela Khan Academy ou OpenRouter.

## Arquivos

- `nova-estudos.js`: bundle único carregado pelo bookmarklet.
- `nova-max.js`: protótipo alternativo anterior.
- `src/`: módulos de desenvolvimento da interface, leitura e tutor.
- `assets/nova-estudos-logo.svg`: marca do projeto.
