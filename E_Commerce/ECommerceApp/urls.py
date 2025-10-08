from django.urls import path
from . import views

urlpatterns = [
    path('', views.home, name='home'),
    path('about/', views.about, name='about'),
    path('women/', views.women, name='women'),
    path('men/', views.men, name='men'),
    path('accessories/', views.accessories, name='accessories'),
    path('billing/', views.billing, name='billing'),
]

