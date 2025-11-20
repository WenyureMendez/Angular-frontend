import { Component, OnInit } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { PanelMenu } from 'primeng/panelmenu';

@Component({
  selector: 'app-aside',
  standalone: true,
  imports: [PanelMenu],
  templateUrl: './aside.html',
  styleUrls: ['./aside.css']
})
export class Aside implements OnInit {

  items: MenuItem[] = [];

  ngOnInit() {
    this.items = [
      {
        label: 'Clientes y Vehículos',
        icon: 'pi pi-users',
        items: [
          { label: 'Clientes', icon: 'pi pi-user', routerLink: '/customers' },
          { label: 'Vehículos', icon: 'pi pi-truck', routerLink: '/vehicles' }
        ]
      },
      {
        label: 'Citas y Seguros',
        icon: 'pi pi-calendar',
        items: [
          { label: 'Citas', icon: 'pi pi-clock', routerLink: '/appointments' },
          { label: 'Seguros', icon: 'pi pi-shield', routerLink: '/insurances' }
        ]
      },
      {
        label: 'Facturación',
        icon: 'pi pi-credit-card',
        items: [
          { label: 'Facturas', icon: 'pi pi-file', routerLink: '/invoices' },
          { label: 'Pagos', icon: 'pi pi-wallet', routerLink: '/payments' }
        ]
      },
      {
        label: 'Mecánicos y Servicios',
        icon: 'pi pi-wrench',
        items: [
          { label: 'Mecanicos', icon: 'pi pi-user', routerLink: '/mechanics' },
          { label: 'Servicios', icon: 'pi pi-briefcase', routerLink: '/services' }
        ]
      },
      {
        label: 'Repuestos',
        icon: 'pi pi-tools',
        routerLink: '/spareparts'
      },
      {
        label: 'Órdenes de Trabajo',
        icon: 'pi pi-file',
        items: [
          { label: 'Orden de Trabajo', icon: 'pi pi-file', routerLink: '/workorders' },
          { label: 'Orden de Servicio', icon: 'pi pi-wrench', routerLink: '/workorderservices' },
          { label: 'Orden de Respuesto', icon: 'pi pi-shopping-bag', routerLink: '/workorderspareparts' }
        ]
      }
    ];
  }

}
