# Configuração do Projeto Angular - Sistema de Controle de Estoque

## Estrutura do Projeto

```
src/
├── app/
│   ├── core/
│   │   ├── auth/
│   │   │   ├── auth.service.ts
│   │   │   ├── auth.guard.ts
│   │   │   └── role.guard.ts
│   │   ├── interceptors/
│   │   │   └── auth.interceptor.ts
│   │   ├── services/
│   │   │   ├── api.service.ts
│   │   │   ├── notification.service.ts
│   │   │   └── loading.service.ts
│   │   └── models/
│   │       └── index.ts
│   ├── shared/
│   │   ├── components/
│   │   │   ├── loading-spinner/
│   │   │   ├── notification/
│   │   │   ├── confirm-dialog/
│   │   │   └── data-table/
│   │   ├── pipes/
│   │   │   ├── currency.pipe.ts
│   │   │   ├── date.pipe.ts
│   │   │   └── status.pipe.ts
│   │   ├── directives/
│   │   │   └── has-permission.directive.ts
│   │   └── utils/
│   │       └── utility.service.ts
│   ├── features/
│   │   ├── auth/
│   │   │   ├── login/
│   │   │   │   ├── login.component.ts
│   │   │   │   ├── login.component.html
│   │   │   │   └── login.component.scss
│   │   │   └── auth.module.ts
│   │   ├── dashboard/
│   │   │   ├── dashboard.component.ts
│   │   │   ├── dashboard.component.html
│   │   │   └── dashboard.component.scss
│   │   ├── usuarios/
│   │   │   ├── list/
│   │   │   ├── create/
│   │   │   ├── edit/
│   │   │   └── usuarios.module.ts
│   │   ├── produtos/
│   │   │   ├── list/
│   │   │   ├── create/
│   │   │   ├── edit/
│   │   │   └── produtos.module.ts
│   │   ├── vendas/
│   │   │   ├── list/
│   │   │   ├── create/
│   │   │   └── vendas.module.ts
│   │   ├── relatorios/
│   │   │   ├── estoque/
│   │   │   ├── vendas/
│   │   │   └── relatorios.module.ts
│   │   └── comissoes/
│   │       ├── list/
│   │       ├── relatorio/
│   │       └── comissoes.module.ts
│   ├── layouts/
│   │   ├── main-layout/
│   │   │   ├── main-layout.component.ts
│   │   │   ├── main-layout.component.html
│   │   │   └── main-layout.component.scss
│   │   └── auth-layout/
│   │       ├── auth-layout.component.ts
│   │       ├── auth-layout.component.html
│   │       └── auth-layout.component.scss
│   ├── app-routing.module.ts
│   ├── app.component.ts
│   └── app.module.ts
├── assets/
│   ├── images/
│   ├── icons/
│   └── styles/
├── environments/
│   ├── environment.ts
│   └── environment.prod.ts
└── styles.scss
```

## Configuração do Ambiente

### environment.ts
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api',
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
  }
};
```

### environment.prod.ts
```typescript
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
  }
};
```

## Dependências Necessárias

### package.json
```json
{
  "name": "controle-estoque-frontend",
  "version": "1.0.0",
  "dependencies": {
    "@angular/animations": "^17.0.0",
    "@angular/cdk": "^17.0.0",
    "@angular/common": "^17.0.0",
    "@angular/compiler": "^17.0.0",
    "@angular/core": "^17.0.0",
    "@angular/forms": "^17.0.0",
    "@angular/material": "^17.0.0",
    "@angular/platform-browser": "^17.0.0",
    "@angular/platform-browser-dynamic": "^17.0.0",
    "@angular/router": "^17.0.0",
    "@angular/service-worker": "^17.0.0",
    "rxjs": "~7.8.0",
    "tslib": "^2.3.0",
    "zone.js": "~0.14.0",
    "chart.js": "^4.4.0",
    "ng2-charts": "^5.0.0",
    "ngx-toastr": "^18.0.0",
    "ngx-spinner": "^16.0.0",
    "ngx-pagination": "^6.0.0",
    "ngx-mask": "^17.0.0",
    "moment": "^2.29.0",
    "lodash": "^4.17.0"
  },
  "devDependencies": {
    "@angular-devkit/build-angular": "^17.0.0",
    "@angular/cli": "^17.0.0",
    "@angular/compiler-cli": "^17.0.0",
    "@types/jasmine": "~5.1.0",
    "@types/node": "^18.18.0",
    "@types/lodash": "^4.14.0",
    "jasmine-core": "~5.1.0",
    "karma": "~6.4.0",
    "karma-chrome-launcher": "~3.2.0",
    "karma-coverage": "~2.2.0",
    "karma-jasmine": "~5.1.0",
    "karma-jasmine-html-reporter": "~2.1.0",
    "typescript": "~5.2.0"
  }
}
```

## Configuração do App Module

### app.module.ts
```typescript
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

// Angular Material
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatChipsModule } from '@angular/material/chips';
import { MatBadgeModule } from '@angular/material/badge';

// Third-party modules
import { ToastrModule } from 'ngx-toastr';
import { NgxSpinnerModule } from 'ngx-spinner';
import { NgxMaskModule } from 'ngx-mask';
import { ChartsModule } from 'ng2-charts';

// Core modules
import { CoreModule } from './core/core.module';
import { SharedModule } from './shared/shared.module';

// Feature modules
import { AuthModule } from './features/auth/auth.module';
import { UsuariosModule } from './features/usuarios/usuarios.module';
import { ProdutosModule } from './features/produtos/produtos.module';
import { VendasModule } from './features/vendas/vendas.module';
import { RelatoriosModule } from './features/relatorios/relatorios.module';
import { ComissoesModule } from './features/comissoes/comissoes.module';

// Components
import { AppComponent } from './app.component';
import { MainLayoutComponent } from './layouts/main-layout/main-layout.component';
import { AuthLayoutComponent } from './layouts/auth-layout/auth-layout.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';

// Services
import { AuthInterceptor } from './core/interceptors/auth.interceptor';

// Routing
import { AppRoutingModule } from './app-routing.module';

@NgModule({
  declarations: [
    AppComponent,
    MainLayoutComponent,
    AuthLayoutComponent,
    DashboardComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule,
    
    // Angular Material
    MatToolbarModule,
    MatSidenavModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    MatCardModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatDialogModule,
    MatSnackBarModule,
    MatProgressSpinnerModule,
    MatChipsModule,
    MatBadgeModule,
    
    // Third-party
    ToastrModule.forRoot({
      timeOut: 5000,
      positionClass: 'toast-top-right',
      preventDuplicates: true,
    }),
    NgxSpinnerModule,
    NgxMaskModule.forRoot(),
    ChartsModule,
    
    // Core and Shared
    CoreModule,
    SharedModule,
    
    // Feature modules
    AuthModule,
    UsuariosModule,
    ProdutosModule,
    VendasModule,
    RelatoriosModule,
    ComissoesModule,
    
    // Routing
    AppRoutingModule
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
```

## Configuração de Rotas

### app-routing.module.ts
```typescript
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/auth/auth.guard';
import { RoleGuard } from './core/auth/role.guard';

const routes: Routes = [
  {
    path: '',
    redirectTo: '/dashboard',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadChildren: () => import('./features/auth/auth.module').then(m => m.AuthModule)
  },
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [AuthGuard],
    children: [
      {
        path: 'dashboard',
        component: DashboardComponent
      },
      {
        path: 'usuarios',
        loadChildren: () => import('./features/usuarios/usuarios.module').then(m => m.UsuariosModule),
        canActivate: [RoleGuard],
        data: { expectedRole: 'ADMIN' }
      },
      {
        path: 'produtos',
        loadChildren: () => import('./features/produtos/produtos.module').then(m => m.ProdutosModule)
      },
      {
        path: 'vendas',
        loadChildren: () => import('./features/vendas/vendas.module').then(m => m.VendasModule),
        canActivate: [RoleGuard],
        data: { expectedRole: 'VENDEDOR' }
      },
      {
        path: 'comissoes',
        loadChildren: () => import('./features/comissoes/comissoes.module').then(m => m.ComissoesModule),
        canActivate: [RoleGuard],
        data: { expectedRole: 'VENDEDOR' }
      },
      {
        path: 'relatorios',
        loadChildren: () => import('./features/relatorios/relatorios.module').then(m => m.RelatoriosModule)
      }
    ]
  },
  {
    path: '**',
    redirectTo: '/dashboard'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
```

## Configuração de Estilos

### styles.scss
```scss
@import '@angular/material/theming';
@include mat-core();

// Definir paleta de cores
$primary: mat-palette($mat-blue, 800);
$accent: mat-palette($mat-green, 600);
$warn: mat-palette($mat-red, 600);

$theme: mat-light-theme($primary, $accent, $warn);
@include angular-material-theme($theme);

// Tema escuro
$dark-primary: mat-palette($mat-blue, 300);
$dark-accent: mat-palette($mat-green, 400);
$dark-warn: mat-palette($mat-red, 400);

$dark-theme: mat-dark-theme($dark-primary, $dark-accent, $dark-warn);

.dark-theme {
  @include angular-material-theme($dark-theme);
}

// Estilos globais
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html, body {
  height: 100%;
  font-family: 'Roboto', sans-serif;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 16px;
}

.card {
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  padding: 24px;
  margin-bottom: 24px;
}

.btn-primary {
  background-color: mat-color($primary);
  color: white;
  border: none;
  border-radius: 4px;
  padding: 8px 16px;
  cursor: pointer;
  
  &:hover {
    background-color: mat-color($primary, darker);
  }
  
  &:disabled {
    background-color: mat-color($primary, lighter);
    cursor: not-allowed;
  }
}

.estoque-baixo {
  color: mat-color($warn);
  font-weight: bold;
}

.estoque-critico {
  color: mat-color($warn);
  font-weight: bold;
  background-color: mat-color($warn, lighter);
}

.loading-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0,0,0,0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
}

// Responsividade
@media (max-width: 768px) {
  .container {
    padding: 0 8px;
  }
  
  .card {
    padding: 16px;
  }
}

// Animações
.fade-in {
  animation: fadeIn 0.3s ease-in;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.slide-in {
  animation: slideIn 0.3s ease-out;
}

@keyframes slideIn {
  from { transform: translateX(-100%); }
  to { transform: translateX(0); }
}
```

## Configuração do Angular CLI

### angular.json
```json
{
  "projects": {
    "controle-estoque": {
      "projectType": "application",
      "schematics": {
        "@schematics/angular:component": {
          "style": "scss"
        }
      },
      "root": "",
      "sourceRoot": "src",
      "prefix": "app",
      "architect": {
        "build": {
          "builder": "@angular-devkit/build-angular:browser",
          "options": {
            "outputPath": "dist/controle-estoque",
            "index": "src/index.html",
            "main": "src/main.ts",
            "polyfills": "src/polyfills.ts",
            "tsConfig": "tsconfig.app.json",
            "assets": [
              "src/favicon.ico",
              "src/assets"
            ],
            "styles": [
              "@angular/material/prebuilt-themes/indigo-pink.css",
              "src/styles.scss"
            ],
            "scripts": []
          },
          "configurations": {
            "production": {
              "budgets": [
                {
                  "type": "initial",
                  "maximumWarning": "500kb",
                  "maximumError": "1mb"
                },
                {
                  "type": "anyComponentStyle",
                  "maximumWarning": "2kb",
                  "maximumError": "4kb"
                }
              ],
              "fileReplacements": [
                {
                  "replace": "src/environments/environment.ts",
                  "with": "src/environments/environment.prod.ts"
                }
              ],
              "outputHashing": "all"
            },
            "development": {
              "buildOptimizer": false,
              "optimization": false,
              "vendorChunk": true,
              "extractLicenses": false,
              "sourceMap": true,
              "namedChunks": true
            }
          },
          "defaultConfiguration": "production"
        },
        "serve": {
          "builder": "@angular-devkit/build-angular:dev-server",
          "configurations": {
            "production": {
              "browserTarget": "controle-estoque:build:production"
            },
            "development": {
              "browserTarget": "controle-estoque:build:development"
            }
          },
          "defaultConfiguration": "development"
        }
      }
    }
  }
}
```

## Comandos de Desenvolvimento

### Instalação
```bash
# Instalar dependências
npm install

# Instalar Angular CLI globalmente (se necessário)
npm install -g @angular/cli
```

### Desenvolvimento
```bash
# Servidor de desenvolvimento
ng serve

# Build para produção
ng build --prod

# Testes unitários
ng test

# Testes e2e
ng e2e

# Linting
ng lint

# Gerar componente
ng generate component features/produtos/create

# Gerar serviço
ng generate service core/services/produto

# Gerar guard
ng generate guard core/auth/auth
```

## Configurações Adicionais

### tsconfig.json
```json
{
  "compileOnSave": false,
  "compilerOptions": {
    "baseUrl": "./",
    "outDir": "./dist/out-tsc",
    "forceConsistentCasingInFileNames": true,
    "strict": true,
    "noImplicitOverride": true,
    "noPropertyAccessFromIndexSignature": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "sourceMap": true,
    "declaration": false,
    "downlevelIteration": true,
    "experimentalDecorators": true,
    "moduleResolution": "node",
    "importHelpers": true,
    "target": "ES2020",
    "module": "ES2020",
    "lib": [
      "ES2020",
      "dom"
    ],
    "paths": {
      "@core/*": ["src/app/core/*"],
      "@shared/*": ["src/app/shared/*"],
      "@features/*": ["src/app/features/*"],
      "@environments/*": ["src/environments/*"]
    }
  },
  "angularCompilerOptions": {
    "enableI18nLegacyMessageIdFormat": false,
    "strictInjectionParameters": true,
    "strictInputAccessModifiers": true,
    "strictTemplates": true
  }
}
```

Esta configuração fornece uma base sólida para o desenvolvimento do frontend Angular com todas as dependências e estruturas necessárias para integrar com a API do sistema de controle de estoque.
