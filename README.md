# Enxovalzinho

Site de gravidez e enxoval do bebê, em português e feito para celular. Veio do artefato "Semanas na data", criado numa conversa com o Claude.

## Telas

- **Hoje**: a semana de gestação a partir do primeiro dia da última menstruação. Também mostra a fruta do tamanho do bebê, liberada a cada semana com um cadeado, além do comprimento, do peso e do que acontece naquela fase.
- **Por data**: com quantas semanas você vai estar numa data qualquer, os marcos da gestação e o mês a mês.
- **Enxoval**: um formulário (estado, lavagem, secagem, fralda, alimentação…) que monta a lista de roupas por tamanho, de acordo com o clima de cada mês. Traz também o resto do enxoval, a mala da maternidade e o que não precisa comprar.

O botão "O bebê é" troca as cores do site (amarelo, rosa ou azul). Tudo o que a pessoa digita fica salvo só no navegador (localStorage).

## Rodar localmente

O site é estático, sem build e sem dependências:

```sh
python -m http.server 8000
# abra http://localhost:8000
```

Para publicar, basta enviar a pasta para qualquer hospedagem estática (GitHub Pages, Netlify, Vercel…).

## Estrutura

```
index.html        marcação das três telas
css/styles.css    estilos e temas
js/semanas.js     cálculo da gestação e tela Por data
js/enxoval.js     formulário e listas do enxoval
js/hoje.js        tela Hoje, frutas e cadeado
js/sexo.js        seletor de sexo e tema de cores
```
