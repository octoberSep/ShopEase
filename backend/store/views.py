from .models import Product, Order
from .serializers import ProductSerializer, OrderSerializer
from rest_framework import generics
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status


class ProductListAPIView(generics.ListAPIView):
    queryset = Product.objects.filter(is_active=True)
    serializer_class = ProductSerializer


class OrderListCreateAPIView(generics.ListCreateAPIView):
    queryset = Order.objects.all().order_by('-created_at')
    serializer_class = OrderSerializer


@api_view(['GET'])
def track_order(request):
    order_number = request.query_params.get('order_number', '').strip()
    email = request.query_params.get('email', '').strip()

    if not order_number or not email:
        return Response(
            {'error': 'Order number and email are required.'},
            status=status.HTTP_400_BAD_REQUEST
        )

    try:
        order = Order.objects.get(
            order_number__iexact=order_number,
            email__iexact=email
        )
        serializer = OrderSerializer(order)
        return Response(serializer.data)

    except Order.DoesNotExist:
        return Response(
            {'error': 'No matching order found.'},
            status=status.HTTP_404_NOT_FOUND
        )