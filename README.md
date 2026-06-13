<div align="center">
  <table>
    <thead>
      <tr>
        <th>
          <img src="https://github.com/RodrigoStranger/imagenes-la-salle/blob/main/logo_secundario_color.png?raw=true" width="150" />
        </th>
        <th>
          <span style="font-weight:bold;">UNIVERSIDAD LA SALLE DE AREQUIPA</span><br />
          <span style="font-weight:bold;">FACULTAD DE INGENIERIAS Y ARQUITECTURA</span><br />
          <span style="font-weight:bold;">DEPARTAMENTO ACADEMICO DE INGENIERIA Y MATEMATICAS</span><br />
          <span style="font-weight:bold;">CARRERA PROFESIONAL DE INGENIERIA DE SOFTWARE</span>
        </th>
      </tr>
    </thead>
  </table>
</div>

<div align="center">
  <h2 style="font-weight:bold;">Constancia de matricula</h2>
</div>

## Tecnologias utilizadas

[![Vue][Vue]][vue-site]
[![TypeScript][TypeScript]][typescript-site]
[![Vite][Vite]][vite-site]
[![Tailwind CSS][Tailwind]][tailwind-site]
[![Node.js][Nodejs]][nodejs-site]
[![JavaScript][JavaScript]][javascript-site]
[![HTML][HTML]][html-site]
[![CSS3][CSS3]][css3-site]
[![Git][Git]][git-site]
[![GitHub][GitHub]][github-site]
[![Vercel][Vercel]][vercel-site]
[![Netlify][Netlify]][netlify-site]
[![Markdown][Markdown]][markdown-site]

[Vue]: https://img.shields.io/badge/Vue.js-42B883?style=for-the-badge&logo=vuedotjs&logoColor=white
[vue-site]: https://vuejs.org/

[TypeScript]: https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white
[typescript-site]: https://www.typescriptlang.org/

[Vite]: https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white
[vite-site]: https://vite.dev/

[Tailwind]: https://img.shields.io/badge/Tailwind%20CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white
[tailwind-site]: https://tailwindcss.com/

[Nodejs]: https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white
[nodejs-site]: https://nodejs.org/

[JavaScript]: https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black
[javascript-site]: https://developer.mozilla.org/docs/Web/JavaScript

[HTML]: https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white
[html-site]: https://developer.mozilla.org/docs/Web/HTML

[CSS3]: https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white
[css3-site]: https://developer.mozilla.org/docs/Web/CSS

[Git]: https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white
[git-site]: https://git-scm.com/

[GitHub]: https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white
[github-site]: https://github.com/

[Vercel]: https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white
[vercel-site]: https://vercel.com/

[Netlify]: https://img.shields.io/badge/Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white
[netlify-site]: https://www.netlify.com/

[Markdown]: https://img.shields.io/badge/Markdown-000000?style=for-the-badge&logo=markdown&logoColor=white
[markdown-site]: https://markdown.es/

## Descripcion de la practica

Esta aplicacion permite generar y visualizar la constancia de matricula de un estudiante consumiendo datos JSON anidados desde una API REST.

El usuario puede buscar por:

1. **CUI**
   - Consulta las matriculas usando el parametro `?cui=VALOR`.

2. **Correo electronico**
   - Consulta las matriculas usando el parametro `?email=VALOR`.

La interfaz muestra la informacion del estudiante, cantidad de cursos, total de creditos, fecha de emision y una tabla con el detalle de los cursos matriculados.

## Consumo de la API

La API original se encuentra en:

```txt
https://sisacad-enrollments-backend.vercel.app/restful/enrollment-certificate/
```

Ejemplo de consulta:

```txt
https://sisacad-enrollments-backend.vercel.app/restful/enrollment-certificate/?cui=20250100
```

El frontend no consume directamente esa URL en produccion. En su lugar, usa un endpoint interno:

```txt
/api/enrollment-certificate?cui=VALOR
/api/enrollment-certificate?email=VALOR
```

Esto se hizo para evitar problemas de CORS en Vercel y Netlify. El navegador llama a una ruta del mismo dominio, y esa ruta serverless reenvia la solicitud hacia el backend real.

## Manejo de JSON anidado

La respuesta de la API contiene objetos anidados como:

1. **student**
   - `cui`
   - `full_name`
   - `email`

2. **workload**
   - `group`
   - `laboratory`
   - `teacher`
   - `course`

3. **course**
   - `code`
   - `name`
   - `acronym`
   - `credits`
   - `year_display`
   - `semester_display`

La aplicacion separa estos datos y los presenta en tarjetas de resumen y una tabla de cursos matriculados.

## Estructura principal

```txt
src/
+-- components/
|   +-- CertificateCourseTable.vue
|   +-- CertificateSearchForm.vue
|   +-- CertificateStudentSummary.vue
|   +-- ErrorModal.vue
|   +-- ui/
+-- composables/
|   +-- useEnrollmentCertificates.ts
+-- services/
|   +-- enrollmentCertificateApi.ts
+-- types/
|   +-- enrollmentCertificate.ts
+-- App.vue
+-- main.ts
+-- style.css
```
