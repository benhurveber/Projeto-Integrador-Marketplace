from django.urls import path, include
from .views import estatisticas_produtos, produtos_vendidos, pedidos_abertos, subtotal_pedidos, ProdutoViewSet, PerfilVendedorViewSet, PedidoViewSet, ItemPedidoViewSet, TagViewSet, MeView, RegisterView
from rest_framework.routers import DefaultRouter

router = DefaultRouter()
router.register(r'produtos', ProdutoViewSet, basename='produto')
router.register(r'vendedores', PerfilVendedorViewSet, basename='vendedor')
router.register(r'pedidos', PedidoViewSet, basename='pedido')
router.register(r'itens-pedido', ItemPedidoViewSet, basename='item-pedido')
router.register(r'tags', TagViewSet, basename='tag')

urlpatterns = [
    path('estatisticas-produtos/', estatisticas_produtos, name='estatisticas_produtos'),
    path('produtos-vendidos/', produtos_vendidos, name='produtos_vendidos'),
    path('pedidos-abertos/', pedidos_abertos, name='pedidos_abertos'),
    path('pedidos/subtotal-pedidos/', subtotal_pedidos, name='subtotal_pedidos'),
    path('auth/register/', RegisterView.as_view(), name='register'),
    path('auth/me/', MeView.as_view(), name='me'),
    path('', include(router.urls)),
]