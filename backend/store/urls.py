from django.urls import path
from .views import (
    ProductListAPIView,
    OrderListCreateAPIView,
    track_order
)

urlpatterns = [
    path('products/', ProductListAPIView.as_view(), name='product-list'),
    path('orders/', OrderListCreateAPIView.as_view(), name='order-list'),
    path('track-order/', track_order, name='track-order'),
]
