# Mi Launcher - Launcher de Minecraft

> Launcher creado con EXO Launcher Creator
> https://exo-launcher.vercel.app

---

## TABLA DE CONTENIDOS

1. [Requisitos Previos](#1-requisitos-previos)
2. [Instalación Local](#2-instalación-local)
3. [Subir a GitHub](#3-subir-a-github)
4. [Publicar en Vercel](#4-publicar-en-vercel)
5. [Convertir a App (EXE/APK)](#5-convertir-a-app-exeapk)
6. [Personalización](#6-personalización)
7. [Solución de Problemas](#7-solución-de-problemas)

---

## 1. REQUISITOS PREVIOS

### Para desarrollo local:
- **Node.js 18+**: https://nodejs.org/
- **npm** (incluido con Node.js)

### Para publicar online:
- **Cuenta de GitHub**: https://github.com/signup
- **Cuenta de Vercel**: https://vercel.com/signup (puedes usar GitHub)

---

## 2. INSTALACIÓN LOCAL

### Paso 1: Extraer el ZIP
Extrae este archivo en una carpeta de tu elección.

### Paso 2: Abrir terminal en la carpeta
- **Windows**: Abre la carpeta, escribe `cmd` en la barra de direcciones
- **Mac/Linux**: Abre Terminal, escribe `cd ` y arrastra la carpeta

### Paso 3: Instalar dependencias
```bash
npm install
```

### Paso 4: Iniciar servidor
```bash
npm run dev
```

### Paso 5: Ver el launcher
Abre http://localhost:3000 en tu navegador.

---

## 3. SUBIR A GITHUB

### Paso 1: Crear repositorio
1. Ve a https://github.com/new
2. Nombra tu repositorio (ej: "mi-launcher")
3. Click en "Create repository"

### Paso 2: Subir archivos
```bash
git init
git add .
git commit -m "Mi launcher"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/TU_REPO.git
git push -u origin main
```

---

## 4. PUBLICAR EN VERCEL

1. Ve a https://vercel.com
2. Login con GitHub
3. Click "Add New" > "Project"
4. Importa tu repositorio
5. Click "Deploy"
6. ¡Listo! Tendrás tu URL (ej: tu-launcher.vercel.app)

---

## 5. CONVERTIR A APP (EXE/APK)

### Método fácil (recomendado):

1. Publica tu launcher en Vercel primero
2. Ve a: **https://v0-web-to-apk-exe.vercel.app**
3. Pega la URL de tu launcher
4. Selecciona Windows (.exe) o Android (.apk)
5. Descarga tu app

---

## 6. PERSONALIZACIÓN

- **Colores/estilos**: Edita `app/globals.css`
- **Configuración**: Edita `app/launcher-config.json`
- **Título**: Edita `app/layout.tsx`

---

## 7. SOLUCIÓN DE PROBLEMAS

### "npm: command not found"
Instala Node.js desde https://nodejs.org/

### "Module not found"
Ejecuta `npm install` de nuevo

### El botón de jugar no funciona
- Necesitas Minecraft instalado
- Permite el protocolo minecraft:// en tu navegador

### Error en Vercel
- Verifica que funciona localmente primero
- Revisa los logs en Vercel

---

## SOPORTE

Creado con **EXO Launcher Creator**
https://exo-launcher.vercel.app

¡Gracias por usar EXO!
