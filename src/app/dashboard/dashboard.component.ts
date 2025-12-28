import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Stat {
  title: string;
  value: string;
  subtitle?: string;
  icon: string;
  colorClass: string;
  change: string;
  isPositive: boolean;
}

interface AccountType {
  type: string;
  count: number;
  percentage: number;
  colorClass: string;
}

interface ClientBalance {
  name: string;
  balance: number;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  totalComptes = 6;
  maxBalance = 1550000;

  stats: Stat[] = [
    {
      title: 'Total Clients',
      value: '5',
      icon: 'bi bi-people-fill',
      colorClass: 'bg-blue',
      change: '+12%',
      isPositive: true
    },
    {
      title: 'Total Comptes',
      value: '6',
      icon: 'bi bi-wallet2',
      colorClass: 'bg-purple',
      change: '+8%',
      isPositive: true
    },
    {
      title: 'Solde Total',
      value: '4,229,647',
      subtitle: 'MAD',
      icon: 'bi bi-graph-up-arrow',
      colorClass: 'bg-green',
      change: '+15%',
      isPositive: true
    },
    {
      title: 'Moyenne/Compte',
      value: '704,941',
      subtitle: 'MAD',
      icon: 'bi bi-calculator-fill',
      colorClass: 'bg-orange',
      change: '+5%',
      isPositive: true
    }
  ];

  accountTypes: AccountType[] = [
    { type: 'Compte Courant', count: 3, percentage: 50, colorClass: 'red' },
    { type: 'Compte Épargne', count: 3, percentage: 50, colorClass: 'indigo' }
  ];

  clientBalances: ClientBalance[] = [
    { name: 'Client A', balance: 1500000 },
    { name: 'Client B', balance: 1550000 },
    { name: 'Client C', balance: 850000 },
    { name: 'Client D', balance: 180000 },
    { name: 'Client E', balance: 149647 }
  ];

  constructor() {}

  ngOnInit(): void {
    this.calculateMaxBalance();
  }

  calculateMaxBalance(): void {
    this.maxBalance = Math.max(...this.clientBalances.map(c => c.balance));
  }
}
