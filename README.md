# Motrikids API

API construida con Django y Django REST Framework para gestionar usuarios con email como identificador principal.

## Requisitos
- Python instalado
- Entorno virtual recomendado (`envs/`)

## Instalacion
```bash
python -m venv envs
# Windows PowerShell
.\envs\Scripts\Activate.ps1

python -m pip install -r requirements.txt
```

## Migraciones
```bash
python manage.py makemigrations
python manage.py migrate
```

## Ejecutar el servidor
```bash
python manage.py runserver
```

El servidor queda en `http://127.0.0.1:8000/`.

## Autenticacion
El proyecto usa autenticacion por defecto de DRF:
- `BasicAuthentication`
- `SessionAuthentication`

En settings se usa permiso por defecto `IsAuthenticated`.

## Endpoints principales
- `GET /api/users/` lista usuarios
- `POST /api/users/` crea usuario (password se guarda con hash)
- `GET /api/users/{id}/` detalle usuario
- `PUT/PATCH /api/users/{id}/` actualiza usuario
- `DELETE /api/users/{id}/` elimina usuario
- `GET /api/authme/me/` retorna el usuario autenticado

## Documentacion Swagger
- `GET /swagger/`
- `GET /redoc/`

## CORS
Se configuro CORS para permitir frontends locales:
- `http://localhost:3000`
- `http://127.0.0.1:3000`

Si necesitas otro origen, agregalo en `principal/principal/settings.py` bajo `CORS_ALLOWED_ORIGINS`.

## Estructura basica
- `manage.py`: comando principal de Django
- `principal/principal/settings.py`: configuracion
- `principal/principal/urls.py`: rutas globales
- `users/models.py`: modelo User personalizado (email como login)
- `users/api/serializers.py`: serializador User
- `users/api/views.py`: vistas API (UserViewSet, UserMeView)
- `users/api/router.py`: rutas de la API
