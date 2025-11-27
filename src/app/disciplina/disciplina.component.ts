import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DisciplinaService } from '../services/disciplina.service';
import { ProfessorService } from '../services/professor.service';
import { Disciplina } from '../models/disciplina.model';
import { Professor } from '../models/professor.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-disciplina',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './disciplina.component.html',
  styleUrl: './disciplina.component.css'
})
export class DisciplinaComponent {

  novaDisciplina: Disciplina = {
    id: null,
    codigo: null,
    nome: '',
    professor: { id: null, nome: '', matricula: 0, cpf: '', dtAdmissao: '' },
    curso: ''
  };

  listaDisciplinas: Disciplina[] = [];
  listaProfessores: Professor[] = [];

  constructor(
    private disciplinaService: DisciplinaService,
    private professorService: ProfessorService,
    private router: Router
  ) {

    this.professorService.getProfessores().subscribe(p => {
      this.listaProfessores = p;
    });

    this.disciplinaService.getDisciplinas().subscribe(d => {
      this.listaDisciplinas = d;
    });
  }

  adicionarDisciplina() {

    const enviar = { ...this.novaDisciplina };
    enviar.codigo = null; // 👈 GARANTE QUE NÃO MANDA 0

    this.disciplinaService.adicionarDisciplina(enviar).subscribe(() => {

      this.disciplinaService.getDisciplinas().subscribe(d => {
        this.listaDisciplinas = d;
      });

      this.novaDisciplina = {
        id: null,
        codigo: null,   // 👈 reset correto
        nome: '',
        professor: { id: null, nome: '', matricula: 0, cpf: '', dtAdmissao: '' },
        curso: ''
      };
    });
  }

  irParaAluno() {
    this.router.navigate(['/aluno']);
  }

  irParaProfessor() {
    this.router.navigate(['/professor']);
  }

    irParaLancamento() {
    this.router.navigate(['/lancamento']);
  }
}
