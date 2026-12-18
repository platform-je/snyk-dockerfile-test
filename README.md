# snyk-dockerfile-test

Repo de prueba para validar escaneos de Snyk. **No usar en producción**: las versiones son antiguas a propósito.

## Qué debería detectar Snyk

| Producto | Archivo | Hallazgos esperados |
| --- | --- | --- |
| Snyk Container | `Dockerfile` | Vulnerabilidades de la imagen base `node:14.15.0` y recomendación de una base más nueva |
| Snyk Open Source | `package.json` / `package-lock.json` | Vulnerabilidades en `express@4.16.0` y `lodash@4.17.11` |

## Probar con la CLI

```sh
snyk container test node:14.15.0 --file=Dockerfile
snyk test
```
