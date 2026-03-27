"""WSGI config for principal project."""

import os

from django.core.wsgi import get_wsgi_application

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'principal.principal.settings')

application = get_wsgi_application()
