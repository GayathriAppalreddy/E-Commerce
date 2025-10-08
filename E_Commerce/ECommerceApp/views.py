from django.shortcuts import render

def home(request):
    return render(request, 'ECommerceApp/home.html')

def about(request):
    return render(request, 'ECommerceApp/about.html')

def women(request):
    return render(request, 'ECommerceApp/women.html')

def men(request):
    return render(request, 'ECommerceApp/men.html')

def accessories(request):
    return render(request, 'ECommerceApp/accessories.html')

def billing(request):
    return render(request, 'ECommerceApp/billing.html')
