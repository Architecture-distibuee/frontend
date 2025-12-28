import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ClientService } from '../services/client.service';
import { AccountsService } from '../services/accounts.service';
import { Client } from '../model/client.model';
import { Compte } from '../model/account.model';
import { CommonModule } from '@angular/common';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-client-accounts',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './client-accounts.component.html',
  styleUrls: ['./client-accounts.component.css']
})
export class ClientAccountsComponent implements OnInit {
  clientId!: number;
  client: Client | null = null;
  comptes: Compte[] = [];
  errorMessage: string = '';
  loading: boolean = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private clientService: ClientService,
    private accountsService: AccountsService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.clientId = +this.route.snapshot.params['id'];
    console.log('🔍 Client ID:', this.clientId);

    forkJoin({
      client: this.clientService.getClientById(this.clientId),
      comptes: this.accountsService.getAccountsByClient(this.clientId)
    }).subscribe({
      next: (result) => {
        console.log('✅ Données reçues:', result);
        this.client = result.client;
        this.comptes = result.comptes;
        this.loading = false;
        this.cdr.detectChanges();
        console.log('🏁 Loading set to false');
      },
      error: (err) => {
        console.error('❌ Erreur:', err);
        this.errorMessage = 'Erreur lors du chargement des données';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  /**
   * ✅ Navigation vers les détails du compte
   */
  viewDetails(compte: Compte): void {
    console.log('👉 Navigation vers:', compte.id);
    this.router.navigate(['/accounts', compte.id]);
  }

  /**
   * ✅ Retourne l'initiale du nom du client pour l'avatar
   */
  getClientInitial(): string {
    if (!this.client) return '?';

    // Essayer avec 'nom' d'abord
    if (this.client.nom && this.client.nom.length > 0) {
      return this.client.nom.charAt(0).toUpperCase();
    }

    // Essayer avec 'name' si disponible
    if ((this.client as any).name && (this.client as any).name.length > 0) {
      return (this.client as any).name.charAt(0).toUpperCase();
    }

    return '?';
  }

  /**
   * ✅ Retourne la classe CSS selon le type de compte
   */
  getAccountTypeClass(type: string): string {
    if (!type) return 'account-card';

    const typeUpper = type.toUpperCase();
    switch(typeUpper) {
      case 'COURANT':
      case 'CURRENT':
      case 'CURRENTACCOUNT':
        return 'card-current';
      case 'EPARGNE':
      case 'SAVING':
      case 'SAVINGACCOUNT':
        return 'card-saving';
      default:
        return 'account-card';
    }
  }

  /**
   * ✅ Retourne l'icône Bootstrap selon le type de compte
   */
  getAccountIcon(type: string): string {
    if (!type) return 'bi bi-wallet2';

    const typeUpper = type.toUpperCase();
    switch(typeUpper) {
      case 'COURANT':
      case 'CURRENT':
      case 'CURRENTACCOUNT':
        return 'bi bi-credit-card-fill';
      case 'EPARGNE':
      case 'SAVING':
      case 'SAVINGACCOUNT':
        return 'bi bi-piggy-bank-fill';
      default:
        return 'bi bi-wallet2';
    }
  }

  /**
   * ✅ Retourne le nom formaté du type de compte
   */
  getAccountTypeName(type: string): string {
    if (!type) return 'Compte';

    const typeUpper = type.toUpperCase();
    switch(typeUpper) {
      case 'COURANT':
      case 'CURRENT':
      case 'CURRENTACCOUNT':
        return 'Compte Courant';
      case 'EPARGNE':
      case 'SAVING':
      case 'SAVINGACCOUNT':
        return 'Compte Épargne';
      default:
        return type;
    }
  }

  /**
   * ✅ Retourne à la liste des clients
   */
  goBack(): void {
    this.router.navigate(['/clients']);
  }

  /**
   * ✅ Formate un nombre en devise MAD (optionnel)
   */
  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('fr-MA', {
      style: 'currency',
      currency: 'MAD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount);
  }

  /**
   * ✅ Vérifie si un compte est de type Courant
   */
  isCurrentAccount(type: string): boolean {
    if (!type) return false;
    const typeUpper = type.toUpperCase();
    return typeUpper === 'COURANT' || typeUpper === 'CURRENT' || typeUpper === 'CURRENTACCOUNT';
  }

  /**
   * ✅ Vérifie si un compte est de type Épargne
   */
  isSavingAccount(type: string): boolean {
    if (!type) return false;
    const typeUpper = type.toUpperCase();
    return typeUpper === 'EPARGNE' || typeUpper === 'SAVING' || typeUpper === 'SAVINGACCOUNT';
  }
}
