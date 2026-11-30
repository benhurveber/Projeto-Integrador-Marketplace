from django.shortcuts import render
from django.db.models import Sum, Avg, Max, Min, F, DecimalField
from .models import Produto, Pedido, PerfilVendedor, ItemPedido, Tag
from django.http import JsonResponse
from .serializers import PedidoSerializer, ProdutoSerializer, PerfilVendedorSerializer, ItemPedidoSerializer, UserSerializer, RegisterSerializer, TagSerializer
from rest_framework import viewsets, generics
from rest_framework.permissions import IsAuthenticated, IsAuthenticatedOrReadOnly, AllowAny
from django.shortcuts import get_object_or_404
from decimal import Decimal
from django.db.models.functions import Coalesce

# Create your views here.
def estatisticas_produtos(request):
    estatisticas = Produto.objects.aggregate(
        quantidade_produtos = Sum('quantidade_estoque'),
        preco_medio = Avg('preco'),
        maior_preco = Max('preco'),
        menor_preco = Min('preco'),
    )

    return JsonResponse(estatisticas)

def subtotal_pedidos(request):
    pedidos = Pedido.objects.annotate(
        subtotal=Coalesce(
            Sum(
                F('itens_pedido__quantidade') * F('itens_pedido__produto__preco'),
                output_field=DecimalField(max_digits=10, decimal_places=2)
            ),
            Decimal('00.00')
        )
    )

    dados = [
        {'pedido_id': pedido.id, "subtotal": pedido.subtotal.quantize(Decimal('0.01'))}
         for pedido in pedidos
         ]

    return JsonResponse(dados, safe=False)

def produtos_vendidos(request):
    produtos = Produto.objects.annotate(
        total_vendido = Sum('itens_pedido__quantidade'),
    )

    dados = list(produtos.values('id', 'nome', 'descricao', 'preco', 'total_vendido'))

    return JsonResponse(dados, safe=False)

def pedidos_abertos(request):
    query_set_pedidos_abertos = Pedido.objects.abertos()

    serializer = PedidoSerializer(query_set_pedidos_abertos, many=True)

    return JsonResponse(serializer.data, safe=False)

class ProdutoViewSet(viewsets.ModelViewSet):
    queryset = Produto.objects.all()
    serializer_class = ProdutoSerializer    
    permission_classes = [IsAuthenticatedOrReadOnly]

    def perform_create(self, serializer):
        serializer.save(vendedor=self.request.user.perfil_vendedor)

class PerfilVendedorViewSet(viewsets.ModelViewSet):
    queryset = PerfilVendedor.objects.all()
    serializer_class = PerfilVendedorSerializer
    #permission_classes = [IsAuthenticated]

class PedidoViewSet(viewsets.ModelViewSet):
    queryset = Pedido.objects.all()
    serializer_class = PedidoSerializer
    permission_classes = [IsAuthenticated]

class ItemPedidoViewSet(viewsets.ModelViewSet):
    queryset = ItemPedido.objects.all()
    serializer_class = ItemPedidoSerializer

class MeView(generics.RetrieveAPIView):
    """GET /api/auth/me/ - retorna o usuário dono do token (rota protegida)."""
    serializer_class = UserSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        return self.request.user

class RegisterView(generics.CreateAPIView):
    """POST /api/auth/register/ - cria um novo usuário (rota pública)."""
    serializer_class = RegisterSerializer
    permission_classes = [AllowAny]

class TagViewSet(viewsets.ModelViewSet):
    queryset = Tag.objects.all()
    serializer_class = TagSerializer