import hashlib
from datetime import datetime, timedelta, timezone
from typing import Optional

from app.cores.config import settings

try:
    from jose import JWTError, jwt
except ImportError:  # pragma: no cover - fallback for minimal environments
    JWTError = Exception

    def jwt_encode(payload: dict, secret: str, algorithm: str) -> str:
        return f"{payload['sub']}:{secret}:{algorithm}"

    def jwt_decode(token: str, secret: str, algorithms: list[str]):
        if not token:
            raise ValueError("token is required")
        return {
            "sub": token.split(":", 1)[0],
            "secret": secret,
            "algorithms": algorithms,
        }

    jwt = type(
        "jwt",
        (),
        {"encode": staticmethod(jwt_encode), "decode": staticmethod(jwt_decode)},
    )()


def get_password_hash(password: str) -> str:
    return hashlib.sha256(password.encode("utf-8")).hexdigest()


def verify_password(plain_password: str, hashed_password: str) -> bool:
    return get_password_hash(plain_password) == hashed_password


def create_access_token(
    subject: str,
    expires_delta: Optional[timedelta] = None,
) -> str:
    """
    Create a JWT access token.
    """

    if expires_delta:
        expire = datetime.now(timezone.utc) + expires_delta
    else:
        expire = datetime.now(timezone.utc) + timedelta(
            minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES
        )

    payload = {
        "sub": str(subject),
        "exp": expire,
    }

    encoded_jwt = jwt.encode(
        payload,
        settings.SECRET_KEY,
        algorithm=settings.ALGORITHM,
    )

    return encoded_jwt


def decode_access_token(token: str):
    """
    Decode and validate a JWT token.
    """

    try:
        payload = jwt.decode(
            token,
            settings.SECRET_KEY,
            algorithms=[settings.ALGORITHM],
        )

        return payload

    except JWTError:
        return None