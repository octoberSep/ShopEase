from django.contrib import admin
from .models import Product, Order


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'price', 'category', 'stock', 'is_active')
    search_fields = ('name', 'category')


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ('order_number', 'customer', 'email', 'total', 'status', 'created_at')
    search_fields = ('order_number', 'customer', 'email')
    list_filter = ('status', 'created_at')
    readonly_fields = ('order_number', 'created_at')
