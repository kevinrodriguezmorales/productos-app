import { Component } from '@angular/core';
import { Customer } from '../../models/customer.model';
import { Order } from '../../models/order.model';
import { CommonModule } from '@angular/common';
import { Orders } from '../orders/orders';

@Component({
  selector: 'app-customers',
  imports: [CommonModule, Orders],
  templateUrl: './customers.html',
  styleUrl: './customers.scss',
  standalone: true,
})
export class Customers {
  protected customers: Customer[] = [
    { id: 1, name: 'John Doe' },
    { id: 2, name: 'Jane Smith' },
    { id: 3, name: 'Alice Johnson' }
  ]

  protected orders: Order[] = [
    { id: 1, customerId: 1, product: 'Laptop', price: 1200, quantity: 1 },
    { id: 2, customerId: 1, product: 'Mouse', price: 25, quantity: 2 },
    { id: 3, customerId: 2, product: 'Keyboard', price: 45, quantity: 1 },
    { id: 4, customerId: 3, product: 'Monitor', price: 300, quantity: 2 }
  ]

  protected selectedCustomer: Customer | null = null;

  selectCustomer(customer: Customer) {
    this.selectedCustomer = customer;
  }
}
