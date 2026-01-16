from django.urls import path
from .views import notes_view, delete_note

urlpatterns = [
    path('notes', notes_view),
    path('notes/<int:index>', delete_note),
]
