from django.urls import path
from .views import (
    LoginView,
    OffersView,
    RestaurantsListView,
    RestaurantDetailView,
    OrdersView,
)

urlpatterns = [
    # Auth
    path('login', LoginView.as_view(), name='login'),
    path('login/', LoginView.as_view(), name='login_slash'),

    # Offers
    path('restaurants-list/offers', OffersView.as_view(), name='offers'),
    path('restaurants-list/offers/', OffersView.as_view(), name='offers_slash'),

    # Restaurants List
    path('restaurants-list', RestaurantsListView.as_view(), name='restaurants_list'),
    path('restaurants-list/', RestaurantsListView.as_view(), name='restaurants_list_slash'),

    # Restaurant Details
    path('restaurants-list/<int:id>', RestaurantDetailView.as_view(), name='restaurant_detail'),
    path('restaurants-list/<int:id>/', RestaurantDetailView.as_view(), name='restaurant_detail_slash'),

    # Orders
    path('orders', OrdersView.as_view(), name='orders'),
    path('orders/', OrdersView.as_view(), name='orders_slash'),
]
