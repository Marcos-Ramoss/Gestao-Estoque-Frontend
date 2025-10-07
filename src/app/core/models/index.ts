// Enums
export enum Role {
  ADMIN = 'ADMIN',
  VENDEDOR = 'VENDEDOR',
  VISUALIZADOR = 'VISUALIZADOR'
}

export enum TipoMovimentacao {
  ENTRADA = 'ENTRADA',
  SAIDA = 'SAIDA',
  AJUSTE = 'AJUSTE'
}

// Base interfaces
export interface PaginationInfo {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ListResponse<T> {
  data: T[];
  pagination: PaginationInfo;
}

// Auth interfaces
export interface LoginRequest {
  email: string;
  senha: string;
}

export interface LoginResponse {
  token: string;
  tipo: string;
  id: number;
  nome: string;
  email: string;
  role: Role;
}

// Usuario interfaces
export interface CreateUsuarioRequest {
  nome: string;
  email: string;
  senha: string;
  role?: Role;
}

export interface UpdateUsuarioRequest {
  nome: string;
  email: string;
  role?: Role;
  ativo?: boolean;
}

export interface UsuarioResponse {
  id: number;
  nome: string;
  email: string;
  role: Role;
  ativo: boolean;
  createdAt: string;
  updatedAt: string;
}

// Categoria interfaces
export interface CreateCategoriaRequest {
  nome: string;
  descricao?: string;
}

export interface CategoriaResponse {
  id: number;
  nome: string;
  descricao?: string;
  ativo: boolean;
  createdAt: string;
  updatedAt: string;
}

// Produto interfaces
export interface CreateProdutoRequest {
  nome: string;
  descricao?: string;
  sku: string;
  precoCusto: number;
  precoVenda: number;
  estoqueMinimo?: number;
  categoriaId: number;
}

export interface ProdutoResponse {
  id: number;
  nome: string;
  descricao?: string;
  sku: string;
  precoCusto: number;
  precoVenda: number;
  estoqueAtual: number;
  estoqueMinimo: number;
  ativo: boolean;
  categoria: CategoriaResponse;
  createdAt: string;
  updatedAt: string;
}

// Movimentação interfaces
export interface CreateMovimentacaoRequest {
  produtoId: number;
  tipo: TipoMovimentacao;
  quantidade: number;
  motivo?: string;
}

export interface EntradaEstoqueRequest {
  produtoId: number;
  quantidade: number;
  precoCusto?: number;
  motivo?: string;
}

export interface SaidaEstoqueRequest {
  produtoId: number;
  quantidade: number;
  motivo?: string;
}

export interface MovimentacaoResponse {
  id: number;
  produtoId: number;
  produtoNome: string;
  produtoSku: string;
  tipo: TipoMovimentacao;
  quantidade: number;
  motivo?: string;
  data: string;
  createdAt: string;
}

// Venda interfaces
export interface CreateVendaRequest {
  produtoId: number;
  vendedorId: number;
  quantidade: number;
  valorVenda: number;
  percentualComissao?: number;
  mercadoLivreId?: string;
}

export interface UpdateVendaRequest {
  produtoId: number;
  vendedorId: number;
  quantidade: number;
  valorVenda: number;
  percentualComissao?: number;
  mercadoLivreId?: string;
}

export interface VendaResponse {
  id: number;
  produtoId: number;
  nomeProduto: string;
  skuProduto: string;
  categoriaProduto: string;
  vendedorId: number;
  nomeVendedor: string;
  emailVendedor: string;
  quantidade: number;
  valorVenda: number;
  comissao: number;
  percentualComissao: number;
  mercadoLivreId?: string;
  dataVenda: string;
  createdAt: string;
  updatedAt: string;
}

// Comissão interfaces
export interface CalcularComissaoRequest {
  valorVenda: number;
  percentualComissao: number;
}

export interface ComissaoResponse {
  id: number;
  vendedorId: number;
  nomeVendedor: string;
  emailVendedor: string;
  produtoId: number;
  nomeProduto: string;
  skuProduto: string;
  quantidade: number;
  valorVenda: number;
  comissao: number;
  percentualComissao: number;
  mercadoLivreId?: string;
  dataVenda: string;
  createdAt: string;
}

export interface VendedorResponse {
  id: number;
  nome: string;
  email: string;
  role: string;
  ativo: boolean;
}

export interface RelatorioComissaoResponse {
  vendedorId: number;
  nomeVendedor: string;
  emailVendedor: string;
  periodoInicio: string;
  periodoFim: string;
  totalVendas: number;
  valorTotalVendas: number;
  comissaoTotal: number;
  percentualComissao: number;
  detalhesVendas: ComissaoResponse[];
}

// Relatório interfaces
export interface RelatorioResumoEstoqueResponse {
  totalProdutos: number;
  produtosComEstoque: number;
  produtosSemEstoque: number;
  produtosEstoqueBaixo: number;
  produtosEstoqueCritico: number;
  valorTotalEstoque: number;
  valorMedioProduto: number;
  totalMovimentacoes: number;
}

export interface RelatorioVendasPeriodoResponse {
  periodoInicio: string;
  periodoFim: string;
  totalVendas: number;
  totalProdutosVendidos: number;
  valorTotalVendas: number;
  comissaoTotal: number;
  totalVendedores: number;
  ticketMedio: number;
}

export interface RelatorioMovimentacaoResponse {
  id: number;
  produtoId: number;
  nomeProduto: string;
  skuProduto: string;
  categoriaProduto: string;
  tipo: TipoMovimentacao;
  quantidade: number;
  motivo?: string;
  data: string;
  createdAt: string;
}

export interface RelatorioEstoqueBaixoResponse {
  id: number;
  nome: string;
  sku: string;
  categoria: string;
  estoqueAtual: number;
  estoqueMinimo: number;
  precoVenda: number;
  diferenca: number;
  status: string;
}

export interface ProdutoMaisVendidoResponse {
  produtoId: number;
  nomeProduto: string;
  skuProduto: string;
  categoriaProduto: string;
  quantidadeVendida: number;
  valorTotalVendas: number;
  valorMedioVenda: number;
  numeroVendas: number;
  estoqueAtual: number;
}

// Filter interfaces
export interface ProdutoFilter {
  search?: string;
  categoriaId?: number;
  ativo?: boolean;
  page?: number;
  limit?: number;
  orderBy?: string;
  orderDirection?: 'asc' | 'desc';
}

export interface UsuarioFilter {
  search?: string;
  role?: Role;
  ativo?: boolean;
  page?: number;
  limit?: number;
  orderBy?: string;
  orderDirection?: 'asc' | 'desc';
}

export interface MovimentacaoFilter {
  produtoId?: number;
  tipo?: TipoMovimentacao;
  dataInicio?: string;
  dataFim?: string;
  page?: number;
  limit?: number;
  orderBy?: string;
  orderDirection?: 'asc' | 'desc';
}

export interface VendaFilter {
  produtoId?: number;
  vendedorId?: number;
  mercadoLivreId?: string;
  dataInicio?: string;
  dataFim?: string;
  page?: number;
  limit?: number;
  orderBy?: string;
  orderDirection?: 'asc' | 'desc';
}

export interface ComissaoFilter {
  vendedorId?: number;
  produtoId?: number;
  mercadoLivreId?: string;
  dataInicio?: string;
  dataFim?: string;
  page?: number;
  limit?: number;
  orderBy?: string;
  orderDirection?: 'asc' | 'desc';
}

// API Response interfaces
export type ApiResponse<T> = T;
export type ApiListResponse<T> = ListResponse<T>;
export type ApiError = {
  timestamp: string;
  status: number;
  error: string;
  message: string;
  path: string;
};
