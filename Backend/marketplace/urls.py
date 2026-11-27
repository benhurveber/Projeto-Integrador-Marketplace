from django.urls import path, include
from .views import estatisticas_produtos, produtos_vendidos, pedidos_abertos, ProdutoViewSet, PerfilVendedorViewSet, PedidoViewSet, ItemPedidoViewSet
from rest_framework.routers import DefaultRouter

router = DefaultRouter()
router.register(r'produtos', ProdutoViewSet, basename='produto')
router.register(r'vendedores', PerfilVendedorViewSet, basename='vendedor')
router.register(r'pedidos', PedidoViewSet, basename='pedido')
router.register(r'itens-pedido', ItemPedidoViewSet, basename='item-pedido')

urlpatterns = [
    path('estatisticas-produtos/', estatisticas_produtos, name='estatisticas_produtos'),
    path('produtos-vendidos/', produtos_vendidos, name='produtos_vendidos'),
    path('pedidos-abertos/', pedidos_abertos, name='pedidos_abertos'),
    path('', include(router.urls)),
]