import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ClientService } from '../services/client.service';
import { Client } from '../model/client.model';

@Component({
  selector: 'app-clients',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './clients.component.html',
  styleUrls: ['./clients.component.css']
})
export class ClientsComponent implements OnInit {

  clients: Client[] = [];
  filteredClients: Client[] = [];
  searchTerm: string = '';

  showEditModal = false;
  showAddModal = false;

  editForm!: FormGroup;
  addForm!: FormGroup;
  selectedClientId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private clientService: ClientService,
    private router: Router
  ) {
    this.initForms();
  }

  ngOnInit(): void {
    this.loadClients();
  }

  initForms(): void {
    this.editForm = this.fb.group({
      nom: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]]
    });

    this.addForm = this.fb.group({
      nom: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  loadClients(): void {
    this.clientService.getClients().subscribe({
      next: (data: Client[]) => {
        this.clients = data;
        this.filteredClients = data;
      },
      error: (error: any) => console.error('Erreur:', error)
    });
  }

  searchClients(): void {
    const term = this.searchTerm.toLowerCase();
    this.filteredClients = this.clients.filter(client =>
      client.nom.toLowerCase().includes(term) ||
      client.email.toLowerCase().includes(term)
    );
  }

  openEditModal(client: Client): void {
    this.selectedClientId = client.id;
    this.editForm.patchValue({
      nom: client.nom,
      email: client.email
    });
    this.showEditModal = true;
  }

  closeEditModal(): void {
    this.showEditModal = false;
    this.selectedClientId = null;
    this.editForm.reset();
  }

  saveClient(): void {
    if (this.editForm.valid && this.selectedClientId) {
      const updatedClient = {
        id: this.selectedClientId,
        ...this.editForm.value
      };

      this.clientService.updateClient(this.selectedClientId, updatedClient).subscribe({
        next: () => {
          this.loadClients();
          this.closeEditModal();
          alert('Client modifié avec succès !');
        },
        error: (error: any) => {
          console.error('Erreur:', error);
          alert('Erreur lors de la modification');
        }
      });
    }
  }

  openAddModal(): void {
    this.showAddModal = true;
  }

  closeAddModal(): void {
    this.showAddModal = false;
    this.addForm.reset();
  }

  addClient(): void {
    if (this.addForm.valid) {
      this.clientService.saveClient(this.addForm.value).subscribe({
        next: () => {
          this.loadClients();
          this.closeAddModal();
          alert('Client créé avec succès !');
        },
        error: (error: any) => {
          console.error('Erreur:', error);
          alert('Erreur lors de la création');
        }
      });
    }
  }

  deleteClient(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce client ?')) {
      this.clientService.deleteClient(id).subscribe({
        next: () => {
          this.loadClients();
          alert('Client supprimé avec succès !');
        },
        error: (error: any) => {
          console.error('Erreur:', error);
          alert('Erreur lors de la suppression');
        }
      });
    }
  }

  viewAccounts(clientId: number): void {
    this.router.navigate(['/client-accounts', clientId]);
  }
}
