"""
Utility functions for encryption and security.
"""

from django.contrib.auth.hashers import make_password, check_password


def hash_password(password):
    """
    Hash a password.
    
    Args:
        password: Plain text password
        
    Returns:
        Hashed password
    """
    return make_password(password)


def verify_password(plain_password, hashed_password):
    """
    Verify a password against a hash.
    
    Args:
        plain_password: Plain text password
        hashed_password: Hashed password
        
    Returns:
        True if passwords match, False otherwise
    """
    return check_password(plain_password, hashed_password)
