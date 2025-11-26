import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AlunoService } from '../services/aluno.service';
import { Aluno } from '../models/aluno.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-aluno',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './aluno.component.html',
  styleUrl: './aluno.component.css'
})
export class AlunoComponent {

  novoAluno: Aluno = {
    id: null,
    ra: '',
    nome: '',
    dtNascimento: '',
    curso: '',
    cpf: '',
    anoIngreso: null,
    periodoAtual: null
  };

  listaAlunos: Aluno[] = [];

  constructor(private alunoService: AlunoService, private router: Router) {
    this.alunoService.getAlunos().subscribe(alunos => {
      this.listaAlunos = alunos;
    });
  }

  adicionarAluno() {
    this.alunoService.adicionarAluno(this.novoAluno).subscribe(() => {
      this.alunoService.getAlunos().subscribe(alunos => {
        this.listaAlunos = alunos;
      });

      this.novoAluno = {
        id: null,
        ra: '',
        nome: '',
        dtNascimento: '',
        curso: '',
        cpf:'',
        anoIngreso: null,
        periodoAtual: null
      };
    });
  }

  irParaProfessor() {
    this.router.navigate(['/professor']);
  }

  irParaDisciplina() {
    this.router.navigate(['']);
  }
}
