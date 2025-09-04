from django.shortcuts import render, redirect
from django.http import HttpResponse
from .models import *
from .forms import ContactForm
from django.contrib import messages

def index(request):
    if request.method == 'POST':
        form = ContactForm(request.POST)
        if form.is_valid():
            form.save()
            email = form.cleaned_data.get('email')
            messages.success(request, f'Thanks for contacting us {email}. We get back to you later.')
            return redirect('/')
        else:
            messages.error(request, 'Invalid message inputs...')
    else:
        form = ContactForm()
    
    context = {
        'form' : form,
        'title' : 'Home-Page'
    }
    return render(request, 'index.html', context)

