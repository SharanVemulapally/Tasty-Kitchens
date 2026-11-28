import datetime
import jwt
from django.conf import settings

JWT_SECRET = settings.SECRET_KEY
JWT_ALGORITHM = 'HS256'

def generate_jwt_token(username):
    payload = {
        'username': username,
        'exp': datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(days=30),
        'iat': datetime.datetime.now(datetime.timezone.utc),
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)

def decode_jwt_token(token):
    try:
        return jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
    except (jwt.ExpiredSignatureError, jwt.InvalidTokenError):
        return None

def verify_request_auth(request):
    auth_header = request.headers.get('Authorization', '')
    if not auth_header:
        # Check Cookies if not in header
        auth_header = request.COOKIES.get('jwt_token', '')
        if auth_header:
            return decode_jwt_token(auth_header)
        return None
    
    parts = auth_header.split()
    if len(parts) == 2 and parts[0].lower() == 'bearer':
        token = parts[1]
        return decode_jwt_token(token)
    elif len(parts) == 1:
        return decode_jwt_token(parts[0])
    return None
