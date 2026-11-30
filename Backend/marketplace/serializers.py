from rest_framework import serializers
from .models import Pedido, Produto, PerfilVendedor, Tag, PerfilCliente, User, ItemPedido
from django.contrib.auth.models import User
from django.contrib.auth.password_validation import validate_password

class UserSerializer(serializers.ModelSerializer):
    """Dados do usuário logado (nunca expõe a senha)."""
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'last_name', 'is_staff', 'date_joined']
        read_only_fields = fields

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, validators=[validate_password])
    password2 = serializers.CharField(write_only=True, label='Confirmação de senha')

    class Meta:
        model = User
        fields = ['username', 'email', 'first_name', 'last_name', 'password', 'password2']

    def validate(self, attrs):
        if attrs['password'] != attrs['password2']:
            raise serializers.ValidationError({'password2': 'As senhas não conferem'})
        return attrs

    def create(self, validated_data):
        validated_data.pop('password2')
        return User.objects.create_user(**validated_data)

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
    tags = TagSerializer(many=True, read_only=True)
    tags_ids = serializers.PrimaryKeyRelatedField(many=True, queryset=Tag.objects.all(), write_only=True, source="tags")
    class Meta:
        model = Produto
        fields = ['id', 'nome', 'descricao', 'preco', 'quantidade_estoque', 'tags', 'tags_ids']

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