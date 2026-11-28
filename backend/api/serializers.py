from rest_framework import serializers
from .models import Offer, Restaurant, FoodItem, Order, OrderItem

class OfferSerializer(serializers.ModelSerializer):
    class Meta:
        model = Offer
        fields = ['id', 'image_url']

class FoodItemSerializer(serializers.ModelSerializer):
    id = serializers.SerializerMethodField()

    class Meta:
        model = FoodItem
        fields = ['id', 'name', 'cost', 'rating', 'food_type', 'image_url']

    def get_id(self, obj):
        return str(obj.id)

class RestaurantListSerializer(serializers.ModelSerializer):
    id = serializers.SerializerMethodField()
    user_rating = serializers.SerializerMethodField()

    class Meta:
        model = Restaurant
        fields = ['id', 'name', 'cuisine', 'image_url', 'user_rating', 'cost_for_two', 'location']

    def get_id(self, obj):
        return str(obj.id)

    def get_user_rating(self, obj):
        return {
            'rating': obj.rating,
            'rating_color': obj.rating_color,
            'rating_text': obj.rating_text,
            'total_reviews': obj.reviews_count,
        }

class RestaurantDetailSerializer(serializers.ModelSerializer):
    id = serializers.SerializerMethodField()
    food_items = FoodItemSerializer(many=True, read_only=True)

    class Meta:
        model = Restaurant
        fields = [
            'id',
            'name',
            'cuisine',
            'image_url',
            'rating',
            'reviews_count',
            'cost_for_two',
            'location',
            'food_items',
        ]

    def get_id(self, obj):
        return str(obj.id)

class OrderItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = ['id', 'name', 'cost', 'quantity']

class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)

    class Meta:
        model = Order
        fields = ['id', 'username', 'total_cost', 'created_at', 'items']
