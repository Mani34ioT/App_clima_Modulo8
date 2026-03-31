🌦️ App de Clima - Limache (Proyecto Final)

Esta es una Single Page Application (SPA) desarrollada con Vue.js que consume datos meteorológicos en tiempo real para la zona de Limache y sus alrededores. El proyecto demuestra el uso de componentes, rutas dinámicas, gestión de estado global y consumo de APIs externas.

🔗 Enlace al Proyecto

    Repositorio en GitHub: https://github.com/Mani34IoT/App_clima_Modulo8 

🛠️ Instrucciones de Ejecución Local

Para ejecutar este proyecto en tu computadora, sigue estos pasos:

Requisitos previos:

    Node.js (Versión 16 o superior).

    npm (Gestor de paquetes de Node).

Pasos para iniciar:

    Instalar dependencias:
    Bash

npm install

Lanzar servidor de desarrollo:
Bash

    npm run dev

    Acceso: Abre tu navegador en http://localhost:5173.

    Nota sobre API Key: Este proyecto utiliza la API de Open-Meteo, la cual es de acceso libre y no requiere configuración de variables de entorno (.env) ni llaves privadas.

🗺️ Rutas de la Aplicación 

    Home (/): Panel principal con el clima actual de 5 localidades y alertas automáticas.

Detalle (/lugar/:id): Información expandida con estadísticas semanales calculadas dinámicamente.

Favoritos (/favoritos): Sección privada para gestionar los lugares preferidos del usuario.

    Login (/login): Interfaz de acceso para usuarios registrados.

✨ Funcionalidades Clave 

    Consumo de API Real: Uso de Axios para obtener datos en vivo, eliminando el uso de datos estáticos.

Gestión de Estado (Vuex): Centralización de la autenticación de usuario y la lista de favoritos.

Sistema de Alertas: Lógica programada que genera un aviso visual si la temperatura en la zona supera los 25°C.

Estadísticas Dinámicas: Cálculo de promedios, temperaturas máximas y mínimas a partir del pronóstico de 7 días.