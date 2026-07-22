# Shop 502 — Cart TUI (POC)

Prueba de concepto de una TUI (Text User Interface) para el manejo del carrito de un usuario
anónimo, hecha en Node.js. Ver [AGENTS.md](./AGENTS.md) para lineamientos de contribución.

## Requisitos

- Node.js 22+

## Uso

```bash
npm install
npm start
```

Ejemplo de sesión:

```
Por favor ingrese su nombre.
> Rodrigo Custodio
Hola Rodrigo Custodio! Que deseas modificar en tu carrito?
> 12345 5
Tu carrito es:
   - 12345 con 5 unidades
Que más deseas hacer?
> bye
Adiós fue un gusto atenderte!
```

El formato de cada operación es `<id de producto> <cantidad a sumar o restar>`. Cantidades
negativas restan del carrito; si la cantidad llega a 0 el producto se elimina. Escribe `bye`
para salir.

## Tests

```bash
npm test
```

Corre la suite completa (Vitest) con reporte de coverage. El umbral mínimo configurado en
`vitest.config.js` es 80% (statements, branches, functions, lines).

## Build

Genera un binario standalone con [`@yao-pkg/pkg`](https://github.com/yao-pkg/pkg):

```bash
npx pkg bin/shop502.js --target node22-linux-x64 --output dist/shop502
```

En CI, el workflow `.github/workflows/release.yml` genera binarios para Linux, Windows y macOS
en cada merge a `main` y los publica en GitHub Artifacts.

## Contribuir

Este repo sigue [GitHub Flow](https://docs.github.com/en/get-started/using-github/github-flow):
ramas de feature desde `main`, PR obligatoria, revisión de al menos otro desarrollador que no
sea el autor, y merge solo después de que la CI pase. Para aplicar esta regla en GitHub, se debe
configurar branch protection en `main` y bloquear el push directo antes de mergear.
