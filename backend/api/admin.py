from django.contrib import admin
from .models import Offer, Restaurant, FoodItem, Order, OrderItem

class FoodItemInline(admin.TabularInline):
    model = FoodItem
    extra = 1

@admin.register(Restaurant)
class RestaurantAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'cuisine', 'rating', 'cost_for_two', 'location')
    search_fields = ('name', 'cuisine', 'location')
    inlines = [FoodItemInline]

@admin.register(Offer)
class OfferAdmin(admin.ModelAdmin):
    list_display = ('id', 'image_url')

@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ('id', 'username', 'total_cost', 'created_at')
    list_filter = ('created_at',)

@admin.register(OrderItem)
class OrderItemAdmin(admin.ModelAdmin):
    list_display = ('id', 'order', 'name', 'cost', 'quantity')
