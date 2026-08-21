# Comadre

## Descripción General
Comadre es una aplicación móvil diseñada para empoderar a mujeres en zonas rurales mediante una red de intercambio. La plataforma permite a las usuarias que cuentan con teléfonos inteligentes realizar trueques directos de bienes y artículos de necesidad básica entre ellas mismas, fomentando la economía solidaria y facilitando el acceso a recursos sin intermediarios.

## Tecnologías Utilizadas
*   **Lenguajes:** TypeScript, JavaScript y CSS.
*   **Entorno y Configuración:** Proyecto basado en el ecosistema Node.js (gestión mediante `package.json` y tipado estricto con `tsconfig.json`), estructurado para desarrollo de aplicaciones (evidenciado por la presencia de `app.json`, archivo de configuración estándar en entornos móviles como React Native con Expo).

## Instalación Básica y Ejecución del Sistema

1. Clonar el repositorio en tu máquina local:
   `git clone https://github.com/denisreyes-star/Comadre.git`
2. Ingresar al directorio principal del proyecto:
   `cd Comadre`
3. Instalar todas las dependencias:
   `npm install`
4. Ejecutar el sistema en entorno de desarrollo:
   `npm start`

## Seguridad y Roles del Sistema
Para garantizar el control de acceso y las buenas prácticas, el sistema define los siguientes permisos:
*   **Admin:** Gestión global de la plataforma, usuarios y moderación del catálogo de trueques.
*   **Usuario:** Perfil estándar para las mujeres de la comunidad que publican artículos y gestionan sus intercambios.
*   **Auditor:** Perfil de supervisión para la revisión de métricas, registros y transparencia de la plataforma.
