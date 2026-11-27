from rest_framework import serializers
from .models import Pedido, Produto, PerfilVendedor, Tag, PerfilCliente, User, ItemPedido

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username']

class PerfilClienteSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    class Meta:
        model = PerfilCliente
        fields = ['user', 'cpf', 'data_nascimento', 'telefone']

class TagSerializer(serializers.ModelSerializer):
    class Meta:
        model = Tag
        fields = '__all__'

class PedidoSerializer(serializers.ModelSerializer):
    cliente = PerfilClienteSerializer(read_only=True)
    class Meta:
        model = Pedido
        fields = ['id', 'data_pedido', 'status', 'cliente']

class ProdutoSerializer(serializers.ModelSerializer):
    # tags = TagSerializer(many=True, read_only=True)
    class Meta:
        model = Produto
        fields = ['id', 'nome', 'descricao', 'preco', 'quantidade_estoque', 'tags']

class PerfilVendedorSerializer(serializers.ModelSerializer):
    produtos = ProdutoSerializer(many=True, read_only=True)
    class Meta:
        model = PerfilVendedor
        fields = ['id', 'cpf', 'data_nascimento', 'telefone', 'user', 'produtos']

class ItemPedidoSerializer(serializers.ModelSerializer):
    produto = ProdutoSerializer(read_only=True)
    class Meta:
        model = ItemPedido
        fields = ['id', 'quantidade', 'preco_venda', 'pedido', 'produto']