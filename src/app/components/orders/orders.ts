import { Component, Input } from '@angular/core';
import { Customer } from '../../models/customer.model';
import { Order } from '../../models/order.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-orders',
  imports: [CommonModule],
  templateUrl: './orders.html',
  styleUrl: './orders.scss',
  standalone: true,
})
export class Orders {
  @Input() customer!: Customer;
  @Input() orders: Order[] = [];

  get ordersCustomer() {
    return this.orders.filter(order => order.customerId === this.customer?.id);
  }

  get total() {
    return this.ordersCustomer.reduce((sum, order) => sum + order.price * order.quantity, 0);
  }
}
