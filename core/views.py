from django.shortcuts import render


def index(request):
    return render(request, 'core/index.html')

def home(request):
    return render(request, 'core/home.html')

def about(request):
    return render(request, 'core/about.html')

def skills(request):
    return render(request, 'core/skills.html')

def projects(request):
    return render(request, 'core/projects.html')

def resume(request):
    return render(request, 'core/resume.html')

def contact(request):
    return render(request, 'core/contact.html')
