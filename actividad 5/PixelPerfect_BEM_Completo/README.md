# PixelPerfect Studio - BEM + SASS

Proyecto académico basado en el caso de PixelPerfect Studio.

## ¿Qué incluye?
- Página web completa y responsive.
- Navbar con navegación interna.
- Hero principal.
- Tres cards de cursos.
- Botones "Ver más" con modal interactivo.
- Sección de beneficios.
- Footer.
- Menú responsive para pantallas pequeñas.

## Metodología BEM
- Bloques: `navbar`, `hero`, `course-card`, `benefit`, `modal`, etc.
- Elementos: `course-card__title`, `hero__button`, `navbar__link`, etc.
- Modificadores: `course-card--featured`, `course-card__icon--yellow`, `navbar__menu--open`, etc.

## SASS
La carpeta `scss/` está dividida por responsabilidad:
- `_variables.scss`
- `_base.scss`
- `_navbar.scss`
- `_hero.scss`
- `_section.scss`
- `_card.scss`
- `_benefit.scss`
- `_modal.scss`
- `_footer.scss`
- `styles.scss`

`styles.css` es la versión compilada que utiliza el navegador.

## Cómo abrir
1. Descomprimir el proyecto.
2. Abrir `index.html`.
3. Probar los enlaces del menú.
4. Presionar "Ver más" en las cards para abrir la información del curso.
5. En una ventana pequeña, probar el botón del menú.

No necesita servidor, base de datos ni conexión externa.
