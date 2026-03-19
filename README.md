# Administrador Pacientes de Veterinaria (APV) 🐶🐱​🐹​🐰​- Frontend React​:

Frontend en React para administrar pacientes de veterinaria.

Tiene las siguientes características:

- CRU (Sin Delete) de "Veterinario".
- CRUD de "Paciente".
- Autenticación con JSON Web Token (JWT) Bearer Token.
- Pantallas de: Login, Registro, Olvido Password, Listado y Creación de pacientes(Admin), Edición Perfil, Edición de password.


## Run Server 🏃​

Para **desarrollo**: 

1) Instalar dependencias.

```bash
pnpm i
```

2) Crear en la raíz un archivo "**.env**", con la siguiente variable de entorno:

`VITE_BACKEND_URL=http://localhost:PORT`

3) Correr servidor con:

```bash
pnpm run dev
```
___

Para **producción**: 

1) Repetir pasos No.1 y No.2 de desarrollo.

2) Correr servidor con:

```bash
pnpm run build
```
    
## Screenshots

![App Screenshot Login](./screenshots/preview-login.jpg)

![App Screenshot Registro](./screenshots/preview-registro.jpg)

![App Screenshot Olvido password](./screenshots/preview-olvido-password.jpg)

![App Screenshot Admin](./screenshots/preview-admin.jpg)

![App Screenshot Perfil](./screenshots/preview-perfil.jpg)

![App Screenshot Cambio Password](./screenshots/preview-cambio-password.jpg)