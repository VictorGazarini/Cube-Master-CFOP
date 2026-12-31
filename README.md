<img src="icones/icone-192.png" width="72" alt="">

# Cube Master CFOP

Treino de foco para o método CFOP do cubo mágico 3x3. Instala no celular, funciona sem internet e não tem conta nem anúncio.

**Abrir:** https://victorgazarini.github.io/Cube-Master-CFOP/

## O que faz

- **Treinar:** monta o treino do dia. Revisa o que está para esquecer e ensina padrões novos, passo a passo: parte de como o seu cubo está, te leva até o padrão, entender, resolver junto, repetir e fazer sem olhar. Cada giro aparece em desenho, em palavras e demonstrado no cubo.
- **Loop:** escolhe um padrão e repete sem parar, vendo os giros ou de memória.
- **Padrões:** 41 pares de F2L, 57 OLL e 21 PLL, cada um treinável sozinho. A cruz tem níveis de 3 a 7 giros, com a solução mínima.
- **Escanear cubo:** mostra cada face para a câmera, que captura sozinha, e segue a montagem giro por giro. As imagens são lidas no aparelho e não são salvas nem enviadas.
- **Cronômetro:** com melhor tempo e médias de 5 e de 12.

O progresso fica salvo no navegador do aparelho.

## Instalar no Android

Abre o link no Chrome e toca em **Instalar**, no alto da tela inicial.

## Rodar localmente

```
python3 -m http.server 8000
```

Abre `http://localhost:8000`. A câmera só funciona em `localhost` ou `https`.

## Código

HTML, CSS e JavaScript puros, sem etapa de build.

| Arquivo | Papel |
|---|---|
| `js/cubo.js` | modelo do cubo e dos giros |
| `js/casos.js` | sequências de F2L, OLL e PLL |
| `js/metodo.js` | ordem de estudo, revisão espaçada e resolvedor CFOP |
| `js/leitura.js` | leitura das cores e validação do cubo |
| `js/cena.js` | cubo 3D (Three.js) |
| `js/app.js` | telas |
| `sw.js` | uso sem internet |

Ao mudar qualquer arquivo, troca a `VERSAO` em `sw.js`. Sem isso, quem já instalou continua na versão antiga.

## Marca

Um cubo em ângulo feito só de quadrados, sem contorno, que se desfaz de cima para baixo. As cores são as de um cubo real sem adesivo. Títulos em Michroma, texto em Geist, fundo `#0a0b0d`.

Licenças da biblioteca e das fontes em `vendor/` e `fontes/`.
