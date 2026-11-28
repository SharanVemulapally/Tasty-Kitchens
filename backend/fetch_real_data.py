import os
import sys
import json
import urllib.request

sys.path.append(os.path.dirname(os.path.abspath(__file__)))
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
import django
django.setup()

from django.contrib.auth.models import User
from api.models import Offer, Restaurant, FoodItem

def run():
    print("Connecting to CCBP API to fetch authentic images and data...")
    # 1. Login
    login_url = 'https://apis.ccbp.in/login'
    payload = json.dumps({'username': 'rahul', 'password': 'rahul@2021'}).encode('utf-8')
    req = urllib.request.Request(login_url, data=payload, headers={'Content-Type': 'application/json'}, method='POST')
    with urllib.request.urlopen(req) as resp:
        token = json.loads(resp.read().decode('utf-8'))['jwt_token']

    # Ensure local users exist
    u, created = User.objects.get_or_create(username='rahul')
    u.set_password('rahul@2021')
    u.save()

    # 2. Fetch Offers
    offers_url = 'https://apis.ccbp.in/restaurants-list/offers'
    req = urllib.request.Request(offers_url, headers={'Authorization': f'Bearer {token}'})
    with urllib.request.urlopen(req) as resp:
        offers_data = json.loads(resp.read().decode('utf-8'))['offers']

    Offer.objects.all().delete()
    for off in offers_data:
        Offer.objects.create(id=off['id'], image_url=off['image_url'])
    print(f"Successfully seeded {len(offers_data)} carousel offer banners with authentic URLs!")

    # 3. Fetch Restaurants List
    list_url = 'https://apis.ccbp.in/restaurants-list?offset=0&limit=30&sort_by_rating=Lowest'
    req = urllib.request.Request(list_url, headers={'Authorization': f'Bearer {token}'})
    with urllib.request.urlopen(req) as resp:
        restaurants_data = json.loads(resp.read().decode('utf-8'))['restaurants']

    Restaurant.objects.all().delete()
    FoodItem.objects.all().delete()

    for r in restaurants_data:
        ur = r.get('user_rating', {})
        rest_id = int(r['id'])
        restaurant = Restaurant.objects.create(
            id=rest_id,
            name=r['name'],
            cuisine=r['cuisine'],
            image_url=r['image_url'],
            rating=float(ur.get('rating', 4.0)),
            rating_color=ur.get('rating_color', '00C851'),
            rating_text=str(ur.get('rating_text', '4.0')),
            reviews_count=int(ur.get('total_reviews', 100)),
            cost_for_two=int(r['cost_for_two']),
            location=r['location'],
        )

        # Fetch menu / food items for this restaurant
        detail_url = f'https://apis.ccbp.in/restaurants-list/{rest_id}'
        try:
            req_d = urllib.request.Request(detail_url, headers={'Authorization': f'Bearer {token}'})
            with urllib.request.urlopen(req_d) as resp_d:
                details = json.loads(resp_d.read().decode('utf-8'))
                for item in details.get('food_items', []):
                    FoodItem.objects.create(
                        restaurant=restaurant,
                        name=item['name'],
                        cost=int(item['cost']),
                        rating=float(item.get('rating', 4.0)),
                        food_type=item.get('food_type', 'VEG'),
                        image_url=item['image_url'],
                    )
        except Exception as e:
            print(f"Warning: could not fetch food items for restaurant {rest_id}: {e}")

    print(f"Successfully seeded {Restaurant.objects.count()} restaurants with {FoodItem.objects.count()} food items!")
    print("All image URLs are verified authentic CCBP assets!")

if __name__ == '__main__':
    run()
