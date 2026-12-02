# NOVA ESTUDOS 4.0

Bookmarklet modular para apoio ao estudo.

## Estrutura
- `nova-estudos.js`: entrada/carregador.
- `src/core.js`: estado e utilitários.
- `src/theme.js`: tema preto/vermelho.
- `src/ui.js`: painel glass flutuante, minimizável e arrastável.
- `src/reader.js`: leitura de texto de exercícios visíveis e observação de mudanças.
- `src/tutor.js`: explicação opcional via OpenRouter.
- `src/navigation.js`: botão manual de próxima atividade.

## Instalação
Crie um favorito no Chrome e cole como endereço:

```javascript
javascript:(()=>{const s=document.createElement('script');s.src='https://raw.githubusercontent.com/xsystemxxxx-prog/NOVA-ESTUDOS-/main/nova-estudos.js?v='+Date.now();document.head.appendChild(s)})()
```

O repositório precisa estar público para que o navegador carregue os arquivos raw sem autenticação.

## Segurança
A chave OpenRouter é mantida somente na memória da aba e não é persistida. Uma chave no navegador pode ser exposta a scripts/extensões; para produção, use proxy/backend próprio. Este projeto não falsifica progresso, não manipula tentativas e não envia respostas em nome do estudante.
