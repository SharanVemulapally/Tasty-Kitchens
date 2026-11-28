from django.db import models
from django.contrib.auth.models import User

class Offer(models.Model):
    image_url = models.TextField()

    def __str__(self):
        return f"Offer {self.id}"

class Restaurant(models.Model):
    name = models.CharField(max_length=255)
    cuisine = models.CharField(max_length=255)
    image_url = models.TextField()
    rating = models.FloatField(default=4.0)
    rating_color = models.CharField(max_length=50, default='00C851')
    rating_text = models.CharField(max_length=50, default='4.0')
    reviews_count = models.IntegerField(default=100)
    cost_for_two = models.IntegerField(default=400)
    location = models.CharField(max_length=255, default='Bangalore')

    def __str__(self):
        return self.name

class FoodItem(models.Model):
    FOOD_TYPE_CHOICES = [
        ('VEG', 'VEG'),
        ('NON-VEG', 'NON-VEG'),
    ]

    restaurant = models.ForeignKey(Restaurant, related_name='food_items', on_delete=models.CASCADE)
    name = models.CharField(max_length=255)
    cost = models.IntegerField(default=150)
    rating = models.FloatField(default=4.0)
    food_type = models.CharField(max_length=50, choices=FOOD_TYPE_CHOICES, default='VEG')
    image_url = models.TextField()

    def __str__(self):
        return f"{self.name} ({self.restaurant.name})"

class Order(models.Model):
    username = models.CharField(max_length=150, default='rahul')
    total_cost = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Order #{self.id} by {self.username} - Rs.{self.total_cost}"

class OrderItem(models.Model):
    order = models.ForeignKey(Order, related_name='items', on_delete=models.CASCADE)
    food_item = models.ForeignKey(FoodItem, null=True, blank=True, on_delete=models.SET_NULL)
    name = models.CharField(max_length=255)
    cost = models.IntegerField()
    quantity = models.IntegerField(default=1)

    def __str__(self):
        return f"{self.name} x {self.quantity}"
