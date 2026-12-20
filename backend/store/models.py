import uuid
from django.db import models


def generate_order_number():
    return f"SE-{uuid.uuid4().hex[:10].upper()}"


class Product(models.Model):
    name = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    description = models.TextField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    category = models.CharField(max_length=100)
    image = models.ImageField(upload_to='products/', blank=True, null=True)
    stock = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

    def generate_order_number():
        return f"SE-{uuid.uuid4().hex[:10].upper()}"    

class Order(models.Model):
    order_number = models.CharField(
        max_length=20,
        unique=True,
        default=generate_order_number,
        editable=False
    )
    customer = models.CharField(max_length=200)
    email = models.EmailField()
    total = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(
        max_length=50,
        default="Processing"
    )
    items = models.JSONField(default=list, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Order #{self.id} - {self.customer}"

