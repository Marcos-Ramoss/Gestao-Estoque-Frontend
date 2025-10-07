export const environment = {
  production: true,
  apiUrl: 'https://api.controleestoque.com/api',
  appName: 'Controle de Estoque',
  version: '1.0.0',
  defaultLanguage: 'pt-BR',
  defaultCurrency: 'BRL',
  dateFormat: 'dd/MM/yyyy',
  dateTimeFormat: 'dd/MM/yyyy HH:mm',
  pagination: {
    defaultPageSize: 10,
    pageSizeOptions: [5, 10, 25, 50, 100]
  },
  features: {
    enableNotifications: true,
    enableDarkMode: true,
    enableExport: true,
    enablePrint: true
  },
  jwt: {
    tokenKey: 'auth_token',
    userKey: 'auth_user',
    refreshTokenKey: 'refresh_token'
  },
  theme: {
    primary: '#374151',
    secondary: '#111827',
    accent: '#6b7280',
    background: '#111827',
    surface: '#1f2937',
    text: '#f9fafb'
  }
};
