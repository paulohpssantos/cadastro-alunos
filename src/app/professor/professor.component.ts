import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProfessorService } from '../services/professor.service';
import { Professor } from '../models/professor.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-professor',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './professor.component.html',
  styleUrl: './professor.component.css'
})
export class ProfessorComponent {

  novoProfessor: Professor = {
    id: null,
    nome: '',
    matricula: 0,
    cpf: '',
    dtAdmissao: ''
  };

  listaProfessores: Professor[] = [];

  constructor(
    private professorService: ProfessorService,
    private router: Router
  ) {

    this.professorService.getProfessores().subscribe((profs) => {
      this.listaProfessores = profs;
    });
  }

  adicionarProfessor() {

    const enviar = { ...this.novoProfessor };
    enviar.id = null;

    this.professorService.adicionarProfessor(enviar)
      .subscribe(() => {

        // atualizar lista
        this.professorService.getProfessores().subscribe((profs) => {
          this.listaProfessores = profs;
        });

        // resetar formulário
        this.novoProfessor = {
          id: null,
          nome: '',
          matricula: 0,
          cpf: '',
          dtAdmissao: ''
        };
      });
  }

  irParaAluno() {
    this.router.navigate(['/aluno']);
  }

  irParaDisciplina() {
    this.router.navigate(['']);
  }
}
