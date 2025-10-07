# Documentação da API - Sistema de Controle de Estoque

## Visão Geral

Esta documentação descreve a API REST do Sistema de Controle de Estoque desenvolvida em Java Spring Boot. A API segue os padrões RESTful e utiliza autenticação JWT para segurança.

### Informações Base
- **Base URL**: `http://localhost:8080/api`
- **Autenticação**: JWT Bearer Token
- **Content-Type**: `application/json`
- **Encoding**: UTF-8

### Estrutura de Resposta Padrão

#### Sucesso (200/201)
```json
{
  "data": "conteúdo da resposta",
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "totalPages": 10
  }
}
```

#### Erro (4xx/5xx)
```json
{
  "timestamp": "2025-10-06T17:30:00.000Z",
  "status": 400,
  "error": "Bad Request",
  "message": "Mensagem de erro específica",
  "path": "/api/endpoint"
}
```

---

## Autenticação

### 1. Login
**POST** `/auth/login`

**Descrição**: Autentica o usuário e retorna o token JWT.

**Request Body**:
```json
{
  "email": "admin@controleestoque.com",
  "senha": "admin123"
}
```

**Response** (200):
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "tipo": "Bearer",
  "id": 1,
  "nome": "Administrador",
  "email": "admin@controleestoque.com",
  "role": "ADMIN"
}
```

**Headers Necessários**: 
```
Authorization: Bearer {token}
```

---

## Usuários

### 1. Criar Usuário
**POST** `/usuarios`

**Descrição**: Cria um novo usuário no sistema.

**Request Body**:
```json
{
  "nome": "João Silva",
  "email": "joao@exemplo.com",
  "senha": "senha123",
  "role": "VENDEDOR",
  "ativo": true
}
```

**Response** (201):
```json
{
  "id": 2,
  "nome": "João Silva",
  "email": "joao@exemplo.com",
  "role": "VENDEDOR",
  "ativo": true,
  "createdAt": "2025-10-06T17:30:00.000Z"
}
```

### 2. Listar Usuários
**GET** `/usuarios`

**Descrição**: Lista usuários com paginação e filtros.

**Query Parameters**:
- `page` (int, default: 1): Número da página
- `limit` (int, default: 10): Itens por página
- `nome` (string, optional): Filtro por nome
- `email` (string, optional): Filtro por email
- `role` (string, optional): Filtro por role (ADMIN, VENDEDOR, VISUALIZADOR)
- `ativo` (boolean, optional): Filtro por status ativo

**Response** (200):
```json
{
  "data": [
    {
      "id": 1,
      "nome": "Administrador",
      "email": "admin@controleestoque.com",
      "role": "ADMIN",
      "ativo": true,
      "createdAt": "2025-10-06T17:30:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "totalPages": 1
  }
}
```

### 3. Buscar Usuário por ID
**GET** `/usuarios/{id}`

**Response** (200):
```json
{
  "id": 1,
  "nome": "Administrador",
  "email": "admin@controleestoque.com",
  "role": "ADMIN",
  "ativo": true,
  "createdAt": "2025-10-06T17:30:00.000Z"
}
```

### 4. Atualizar Usuário
**PUT** `/usuarios/{id}`

**Request Body**:
```json
{
  "nome": "João Silva Atualizado",
  "email": "joao.novo@exemplo.com",
  "role": "ADMIN",
  "ativo": true
}
```

### 5. Excluir Usuário
**DELETE** `/usuarios/{id}`

**Response** (204): No Content

---

## Categorias

### 1. Criar Categoria
**POST** `/categorias`

**Request Body**:
```json
{
  "nome": "Eletrônicos",
  "descricao": "Produtos eletrônicos em geral"
}
```

**Response** (201):
```json
{
  "id": 1,
  "nome": "Eletrônicos",
  "descricao": "Produtos eletrônicos em geral",
  "ativo": true,
  "createdAt": "2025-10-06T17:30:00.000Z"
}
```

### 2. Listar Categorias
**GET** `/categorias`

**Query Parameters**:
- `page` (int, default: 1)
- `limit` (int, default: 10)
- `nome` (string, optional)
- `ativo` (boolean, optional)

**Response** (200):
```json
{
  "data": [
    {
      "id": 1,
      "nome": "Eletrônicos",
      "descricao": "Produtos eletrônicos em geral",
      "ativo": true,
      "createdAt": "2025-10-06T17:30:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "totalPages": 1
  }
}
```

### 3. Buscar Categoria por ID
**GET** `/categorias/{id}`

### 4. Atualizar Categoria
**PUT** `/categorias/{id}`

### 5. Excluir Categoria
**DELETE** `/categorias/{id}`

---

## Produtos

### 1. Criar Produto
**POST** `/produtos`

**Request Body**:
```json
{
  "nome": "Smartphone Samsung",
  "descricao": "Smartphone Samsung Galaxy S23",
  "sku": "SAM-S23-128GB",
  "precoCusto": 800.00,
  "precoVenda": 1200.00,
  "estoqueAtual": 50,
  "estoqueMinimo": 10,
  "categoriaId": 1
}
```

**Response** (201):
```json
{
  "id": 1,
  "nome": "Smartphone Samsung",
  "descricao": "Smartphone Samsung Galaxy S23",
  "sku": "SAM-S23-128GB",
  "precoCusto": 800.00,
  "precoVenda": 1200.00,
  "estoqueAtual": 50,
  "estoqueMinimo": 10,
  "ativo": true,
  "categoria": {
    "id": 1,
    "nome": "Eletrônicos",
    "descricao": "Produtos eletrônicos em geral",
    "ativo": true
  },
  "createdAt": "2025-10-06T17:30:00.000Z"
}
```

### 2. Listar Produtos
**GET** `/produtos`

**Query Parameters**:
- `page` (int, default: 1)
- `limit` (int, default: 10)
- `nome` (string, optional)
- `sku` (string, optional)
- `categoriaId` (int, optional)
- `ativo` (boolean, optional)
- `orderBy` (string, default: "nome")
- `orderDirection` (string, default: "asc")

### 3. Buscar Produto por ID
**GET** `/produtos/{id}`

### 4. Buscar Produto por SKU
**GET** `/produtos/sku/{sku}`

**Response** (200):
```json
{
  "id": 1,
  "nome": "Smartphone Samsung",
  "descricao": "Smartphone Samsung Galaxy S23",
  "sku": "SAM-S23-128GB",
  "precoCusto": 800.00,
  "precoVenda": 1200.00,
  "estoqueAtual": 50,
  "estoqueMinimo": 10,
  "ativo": true,
  "categoria": {
    "id": 1,
    "nome": "Eletrônicos"
  },
  "createdAt": "2025-10-06T17:30:00.000Z"
}
```

### 5. Produtos com Estoque Baixo
**GET** `/produtos/estoque-baixo`

**Response** (200):
```json
[
  {
    "id": 2,
    "nome": "Fone Bluetooth",
    "sku": "FONE-BT-001",
    "estoqueAtual": 5,
    "estoqueMinimo": 10,
    "precoVenda": 150.00,
    "categoria": {
      "id": 1,
      "nome": "Eletrônicos"
    }
  }
]
```

### 6. Atualizar Produto
**PUT** `/produtos/{id}`

### 7. Excluir Produto
**DELETE** `/produtos/{id}`

---

## Movimentações de Estoque

### 1. Registrar Entrada de Estoque
**POST** `/movimentacoes/entrada`

**Request Body**:
```json
{
  "produtoId": 1,
  "quantidade": 50,
  "motivo": "Compra de fornecedor"
}
```

**Response** (201):
```json
{
  "id": 1,
  "produtoId": 1,
  "nomeProduto": "Smartphone Samsung",
  "tipo": "ENTRADA",
  "quantidade": 50,
  "motivo": "Compra de fornecedor",
  "data": "2025-10-06T17:30:00.000Z",
  "createdAt": "2025-10-06T17:30:00.000Z"
}
```

### 2. Registrar Saída de Estoque
**POST** `/movimentacoes/saida`

**Request Body**:
```json
{
  "produtoId": 1,
  "quantidade": 2,
  "motivo": "Venda realizada"
}
```

**Response** (201):
```json
{
  "id": 2,
  "produtoId": 1,
  "nomeProduto": "Smartphone Samsung",
  "tipo": "SAIDA",
  "quantidade": 2,
  "motivo": "Venda realizada",
  "data": "2025-10-06T17:30:00.000Z",
  "createdAt": "2025-10-06T17:30:00.000Z"
}
```

### 3. Listar Movimentações
**GET** `/movimentacoes`

**Query Parameters**:
- `produtoId` (int, optional): ID do produto
- `tipo` (string, optional): ENTRADA, SAIDA, AJUSTE
- `dataInicio` (string, optional): Data início (ISO 8601)
- `dataFim` (string, optional): Data fim (ISO 8601)
- `page` (int, default: 1)
- `limit` (int, default: 10)
- `orderBy` (string, default: "data")
- `orderDirection` (string, default: "desc")

**Response** (200):
```json
{
  "data": [
    {
      "id": 1,
      "produtoId": 1,
      "nomeProduto": "Smartphone Samsung",
      "tipo": "ENTRADA",
      "quantidade": 50,
      "motivo": "Compra de fornecedor",
      "data": "2025-10-06T17:30:00.000Z",
      "createdAt": "2025-10-06T17:30:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "totalPages": 1
  }
}
```

### 4. Histórico de Movimentações por Produto
**GET** `/movimentacoes/produto/{produtoId}`

**Response** (200):
```json
[
  {
    "id": 1,
    "produtoId": 1,
    "nomeProduto": "Smartphone Samsung",
    "tipo": "ENTRADA",
    "quantidade": 50,
    "motivo": "Compra de fornecedor",
    "data": "2025-10-06T17:30:00.000Z",
    "createdAt": "2025-10-06T17:30:00.000Z"
  }
]
```

---

## Vendas

### 1. Criar Venda
**POST** `/vendas`

**Request Body**:
```json
{
  "produtoId": 1,
  "vendedorId": 2,
  "quantidade": 1,
  "valorVenda": 1200.00,
  "mercadoLivreId": "ML123456789"
}
```

**Response** (201):
```json
{
  "id": 1,
  "produtoId": 1,
  "nomeProduto": "Smartphone Samsung",
  "vendedorId": 2,
  "nomeVendedor": "João Silva",
  "quantidade": 1,
  "valorVenda": 1200.00,
  "comissao": 120.00,
  "mercadoLivreId": "ML123456789",
  "data": "2025-10-06T17:30:00.000Z",
  "createdAt": "2025-10-06T17:30:00.000Z"
}
```

### 2. Listar Vendas
**GET** `/vendas`

**Query Parameters**:
- `produtoId` (int, optional)
- `vendedorId` (int, optional)
- `mercadoLivreId` (string, optional)
- `dataInicio` (string, optional): ISO 8601
- `dataFim` (string, optional): ISO 8601
- `page` (int, default: 1)
- `limit` (int, default: 10)
- `orderBy` (string, default: "data")
- `orderDirection` (string, default: "desc")

### 3. Buscar Venda por ID
**GET** `/vendas/{id}`

### 4. Atualizar Venda
**PUT** `/vendas/{id}`

**Request Body**:
```json
{
  "quantidade": 2,
  "valorVenda": 2400.00,
  "mercadoLivreId": "ML987654321"
}
```

### 5. Excluir Venda
**DELETE** `/vendas/{id}`

**Response** (204): No Content

---

## Comissões

### 1. Calcular Comissão
**POST** `/comissoes/calcular`

**Request Body**:
```json
{
  "vendedorId": 2,
  "valorVenda": 1000.00
}
```

**Response** (200):
```json
100.00
```

### 2. Listar Comissões
**GET** `/comissoes`

**Query Parameters**:
- `vendedorId` (int, optional)
- `produtoId` (int, optional)
- `dataInicio` (string, optional): ISO 8601
- `dataFim` (string, optional): ISO 8601
- `page` (int, default: 1)
- `limit` (int, default: 10)
- `orderBy` (string, default: "data")
- `orderDirection` (string, default: "desc")

**Response** (200):
```json
{
  "data": [
    {
      "id": 1,
      "vendaId": 1,
      "vendedorId": 2,
      "nomeVendedor": "João Silva",
      "produtoId": 1,
      "nomeProduto": "Smartphone Samsung",
      "quantidadeVendida": 1,
      "valorVenda": 1200.00,
      "valorComissao": 120.00,
      "dataVenda": "2025-10-06T17:30:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "totalPages": 1
  }
}
```

### 3. Comissões por Vendedor
**GET** `/comissoes/vendedor/{vendedorId}`

**Query Parameters**:
- `page` (int, default: 1)
- `limit` (int, default: 10)
- `orderBy` (string, default: "data")
- `orderDirection` (string, default: "desc")

### 4. Relatório de Comissões por Vendedor
**GET** `/comissoes/relatorio/vendedor/{vendedorId}`

**Query Parameters**:
- `dataInicio` (string, optional): Formato yyyy-MM-dd
- `dataFim` (string, optional): Formato yyyy-MM-dd

**Response** (200):
```json
{
  "vendedorId": 2,
  "nomeVendedor": "João Silva",
  "comissaoTotal": 1200.00,
  "valorTotalVendido": 12000.00,
  "totalVendas": 10,
  "detalhesComissoes": [
    {
      "id": 1,
      "vendaId": 1,
      "vendedorId": 2,
      "nomeVendedor": "João Silva",
      "produtoId": 1,
      "nomeProduto": "Smartphone Samsung",
      "quantidadeVendida": 1,
      "valorVenda": 1200.00,
      "valorComissao": 120.00,
      "dataVenda": "2025-10-06T17:30:00.000Z"
    }
  ]
}
```

### 5. Buscar Comissão por ID
**GET** `/comissoes/{id}`

### 6. Listar Vendedores com Comissões
**GET** `/comissoes/vendedores`

**Response** (200):
```json
[
  {
    "id": 2,
    "nome": "João Silva",
    "email": "joao@exemplo.com",
    "role": "VENDEDOR",
    "ativo": true
  }
]
```

---

## Relatórios

### 1. Produtos com Estoque Baixo
**GET** `/relatorios/estoque/baixo`

**Response** (200):
```json
[
  {
    "id": 1,
    "nome": "Smartphone Samsung",
    "sku": "SAM-S23-128GB",
    "categoria": "Eletrônicos",
    "estoqueAtual": 5,
    "estoqueMinimo": 10,
    "precoVenda": 1200.00,
    "diferenca": 5,
    "status": "BAIXO"
  }
]
```

### 2. Resumo do Estoque
**GET** `/relatorios/estoque/resumo`

**Response** (200):
```json
{
  "totalProdutos": 100,
  "produtosComEstoque": 85,
  "produtosSemEstoque": 10,
  "produtosEstoqueBaixo": 15,
  "produtosEstoqueCritico": 5,
  "valorTotalEstoque": 250000.00,
  "valorMedioProduto": 2500.00,
  "totalMovimentacoes": 500
}
```

### 3. Movimentações de Estoque por Período
**GET** `/relatorios/estoque/movimentacoes`

**Query Parameters**:
- `dataInicio` (string, optional): Formato yyyy-MM-dd
- `dataFim` (string, optional): Formato yyyy-MM-dd

**Response** (200):
```json
[
  {
    "id": 1,
    "produtoId": 1,
    "nomeProduto": "Smartphone Samsung",
    "skuProduto": "SAM-S23-128GB",
    "categoriaProduto": "Eletrônicos",
    "tipo": "ENTRADA",
    "quantidade": 50,
    "motivo": "Compra de fornecedor",
    "data": "2025-10-06T17:30:00.000Z",
    "createdAt": "2025-10-06T17:30:00.000Z"
  }
]
```

### 4. Vendas por Período
**GET** `/relatorios/vendas/periodo`

**Query Parameters**:
- `dataInicio` (string, optional): Formato yyyy-MM-dd
- `dataFim` (string, optional): Formato yyyy-MM-dd

**Response** (200):
```json
{
  "periodoInicio": "2025-10-01T00:00:00.000Z",
  "periodoFim": "2025-10-31T23:59:59.000Z",
  "totalVendas": 150,
  "totalProdutosVendidos": 300,
  "valorTotalVendas": 180000.00,
  "comissaoTotal": 18000.00,
  "totalVendedores": 5,
  "ticketMedio": 1200.00
}
```

### 5. Produtos Mais Vendidos
**GET** `/relatorios/vendas/produtos-mais-vendidos`

**Query Parameters**:
- `dataInicio` (string, optional): Formato yyyy-MM-dd
- `dataFim` (string, optional): Formato yyyy-MM-dd
- `limite` (int, default: 10)

**Response** (200):
```json
[
  {
    "produtoId": 1,
    "nomeProduto": "Smartphone Samsung",
    "skuProduto": "SAM-S23-128GB",
    "categoriaProduto": "Eletrônicos",
    "quantidadeVendida": 50,
    "valorTotalVendas": 60000.00,
    "valorMedioVenda": 1200.00,
    "numeroVendas": 50,
    "estoqueAtual": 10
  }
]
```

### 6. Total de Comissões por Período
**GET** `/relatorios/comissoes/total`

**Query Parameters**:
- `dataInicio` (string, optional): Formato yyyy-MM-dd
- `dataFim` (string, optional): Formato yyyy-MM-dd

**Response** (200):
```json
"Total de comissões no período: R$ 18000.00"
```

### 7. Receita Total por Período
**GET** `/relatorios/receita/periodo`

**Query Parameters**:
- `dataInicio` (string, optional): Formato yyyy-MM-dd
- `dataFim` (string, optional): Formato yyyy-MM-dd

**Response** (200):
```json
"Receita total no período: R$ 180000.00"
```

---

## Códigos de Status HTTP

### Sucesso
- **200 OK**: Requisição bem-sucedida
- **201 Created**: Recurso criado com sucesso
- **204 No Content**: Operação bem-sucedida sem conteúdo de retorno

### Erro do Cliente
- **400 Bad Request**: Dados inválidos na requisição
- **401 Unauthorized**: Token inválido ou ausente
- **403 Forbidden**: Acesso negado (sem permissão)
- **404 Not Found**: Recurso não encontrado
- **409 Conflict**: Conflito (ex: email duplicado)

### Erro do Servidor
- **500 Internal Server Error**: Erro interno do servidor

---

## Enums

### Role
```typescript
enum Role {
  ADMIN = "ADMIN",
  VENDEDOR = "VENDEDOR", 
  VISUALIZADOR = "VISUALIZADOR"
}
```

### TipoMovimentacao
```typescript
enum TipoMovimentacao {
  ENTRADA = "ENTRADA",
  SAIDA = "SAIDA",
  AJUSTE = "AJUSTE"
}
```

---

## Validações

### Campos Obrigatórios
- **Usuário**: nome, email, senha, role
- **Categoria**: nome
- **Produto**: nome, sku, precoCusto, precoVenda, categoriaId
- **Movimentação**: produtoId, tipo, quantidade
- **Venda**: produtoId, vendedorId, quantidade, valorVenda

### Regras de Negócio
- **Email**: Deve ser único no sistema
- **SKU**: Deve ser único no sistema
- **Preços**: Devem ser valores positivos
- **Estoque**: Não pode ser negativo
- **Quantidade**: Deve ser maior que zero
- **Saída de Estoque**: Deve verificar disponibilidade

---

## Segurança

### Autenticação JWT
- Token válido por 24 horas
- Header: `Authorization: Bearer {token}`
- Endpoints protegidos requerem token válido

### Controle de Acesso
- **ADMIN**: Acesso total ao sistema
- **VENDEDOR**: Pode criar vendas, ver relatórios
- **VISUALIZADOR**: Apenas visualização de dados

### Endpoints Públicos
- `POST /auth/login`
- `GET /produtos` (apenas listagem)
- `GET /categorias` (apenas listagem)
- `POST /usuarios` (criação temporariamente liberada)

---

## Exemplos de Uso

### Fluxo Completo de Venda

1. **Login**
```bash
POST /auth/login
{
  "email": "vendedor@exemplo.com",
  "senha": "senha123"
}
```

2. **Listar Produtos**
```bash
GET /produtos?page=1&limit=10
Authorization: Bearer {token}
```

3. **Criar Venda**
```bash
POST /vendas
Authorization: Bearer {token}
{
  "produtoId": 1,
  "vendedorId": 2,
  "quantidade": 1,
  "valorVenda": 1200.00
}
```

4. **Verificar Comissão**
```bash
GET /comissoes/vendedor/2
Authorization: Bearer {token}
```

### Monitoramento de Estoque

1. **Verificar Estoque Baixo**
```bash
GET /relatorios/estoque/baixo
Authorization: Bearer {token}
```

2. **Registrar Entrada**
```bash
POST /movimentacoes/entrada
Authorization: Bearer {token}
{
  "produtoId": 1,
  "quantidade": 50,
  "motivo": "Reposição de estoque"
}
```

---

## Documentação Interativa

A API possui documentação interativa disponível em:
- **Swagger UI**: `http://localhost:8080/swagger-ui.html`
- **OpenAPI JSON**: `http://localhost:8080/v3/api-docs`

---

## Suporte

Para dúvidas sobre a API, consulte:
1. Esta documentação
2. Swagger UI para testes interativos
3. Logs da aplicação para debugging
4. Código fonte para implementação detalhada
