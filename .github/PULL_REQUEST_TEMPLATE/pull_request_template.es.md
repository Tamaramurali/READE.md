<!-- Plantilla de PR práctica para colaboradores (Español) -->
# Pull Request

## Resumen

Una línea resumen del cambio.

## Issue relacionado

- Cierra: `#<número-de-issue>` (si aplica)

## Motivación

¿Por qué se necesita este cambio? Proporciona contexto y antecedentes para los revisores.

## Cambios

- Lista los archivos, componentes o cambios de alto nivel realizados.

## Cómo probar

Proporciona pasos y comandos exactos para verificar el cambio localmente. Ejemplo (PowerShell):

```powershell
# Crear venv (si es necesario)
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt

# Ejecutar tests
pytest -q

# Ejecutar el escenario específico para verificar el cambio
# p.ej. python -m mymodule --example
```

## Checklist

- [ ] El código compila y pasa las comprobaciones locales
- [ ] Tests añadidos o actualizados (o marcado N/A)
- [ ] Documentación actualizada (o marcado N/A)
- [ ] No contiene secretos o credenciales
- [ ] Revisores/assignees relevantes añadidos

## Riesgo / Reversión

- Menciona brevemente el nivel de riesgo y cualquier paso para revertir si es necesario.

## Notas para revisores

- Cualquier guía de revisión no obvia o puntos a prestar atención.
