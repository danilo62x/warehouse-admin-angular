import { Injectable } from '@angular/core';

export interface MenuItem {
  label: string;
  icon: string;
  href?: string;
  children?: MenuItem[];
  badge?: string;
}

export interface MenuSection {
  title: string;
  items: MenuItem[];
}

@Injectable({ providedIn: 'root' })
export class MenuService {
  readonly sections: MenuSection[] = [
    {
      title: 'Visão Geral',
      items: [
        { label: 'Dashboard', icon: 'dashboard', href: '/dashboard' },
      ],
    },
    {
      title: 'Armazém',
      items: [
        { label: 'Produtos', icon: 'package', href: '/produtos' },
        { label: 'Movimentações', icon: 'move', href: '/movimentacoes' },
        { label: 'Endereços', icon: 'map-pin', href: '/enderecos' },
        { label: 'Pedidos de Compra', icon: 'clipboard', href: '/pedidos-compra' },
        { label: 'Fornecedores', icon: 'truck', href: '/fornecedores' },
      ],
    },
    {
      title: 'Conta',
      items: [
        { label: 'Perfil', icon: 'user', href: '/profile' },
        { label: 'Configurações', icon: 'settings', href: '/settings' },
      ],
    },
  ];
}
