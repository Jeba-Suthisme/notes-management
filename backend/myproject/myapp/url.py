from django.urls import path
from . import views

urlpatterns = [
    path('signup/', views.signup),
    path('login/', views.login_user),
    path('note/create/', views.create_note),
    path('note/list/', views.get_notes),
    path('note/update/<int:note_id>/', views.update_note),
    path('note/delete/<int:note_id>/', views.delete_note),
]
