# 🔥 Meus Hábitos

Um rastreador de hábitos simples, feito com HTML, CSS e JavaScript puro (sem dependências ou build step).

## Funcionalidades

- Adicionar hábitos com um nome (até 40 caracteres)
- Marcar um hábito como concluído no dia atual
- Visualizar os últimos 7 dias de cada hábito em uma grade semanal
- Acompanhar a sequência (streak) de dias consecutivos
- Excluir hábitos (com confirmação)
- Dados salvos localmente no navegador (`localStorage`) — nada é enviado para um servidor
- Suporte a tema claro/escuro automático, de acordo com a preferência do sistema

## Como rodar

Não há build nem dependências. Basta abrir o arquivo `index.html` diretamente no navegador, ou servir a pasta com um servidor estático simples, por exemplo:

```bash
npx serve .
```

## Estrutura

- `index.html` — marcação da página e template do card de hábito
- `style.css` — estilos e temas (claro/escuro)
- `script.js` — lógica de estado, persistência e renderização
