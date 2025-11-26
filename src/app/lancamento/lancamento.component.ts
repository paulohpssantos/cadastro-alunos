import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Disciplina } from '../models/disciplina.model';
import { Aluno } from '../models/aluno.model';
import { Lancamento } from '../models/lancamento.model';

import { DisciplinaService } from '../services/disciplina.service';
import { AlunoService } from '../services/aluno.service';
import { LancamentoService } from '../services/lancamento.service';

@Component({
  selector: 'app-lancamento',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './lancamento.component.html',
  styleUrl: './lancamento.component.css'
})
export class LancamentoComponent {

  listaDisciplinas: Disciplina[] = [];
  listaAlunos: Aluno[] = [];
  listaLancamentos: Lancamento[] = [];

  disciplinaAtual: Disciplina | null = null;

  constructor(
    private disciplinaService: DisciplinaService,
    private alunoService: AlunoService,
    private lancamentoService: LancamentoService,
    private router: Router
  ) {

    var ref = this;

    this.disciplinaService.getDisciplinas().subscribe(function(disciplinas: Disciplina[]) {
      ref.listaDisciplinas = disciplinas;
    });
  }

  selecionarDisciplina(idTexto: string): void {

    var id = Number(idTexto);
    var ref = this;

    var i = 0;
    while (i < this.listaDisciplinas.length) {
      if (this.listaDisciplinas[i].id === id) {
        this.disciplinaAtual = this.listaDisciplinas[i];
      }
      i = i + 1;
    }

    if (this.disciplinaAtual != null) {

      this.alunoService.getAlunosDaDisciplina(id).subscribe(function(alunos: Aluno[]) {

        ref.listaAlunos = alunos;
        ref.listaLancamentos = [];

        var pos = 0;
        while (pos < alunos.length) {

          var lanc: Lancamento = {
            aluno: alunos[pos],
            disciplina: ref.disciplinaAtual!,
            notas: { bimestre1: 0, bimestre2: 0 },
            faltas: { bimestre1: [], bimestre2: [] }
          };

          ref.listaLancamentos.push(lanc);
          pos = pos + 1;
        }
      });
    }
  }

  gerarFaltas(valorTexto: string) {
    var qtd = Number(valorTexto);
    var lista = [];

    var dia = 1;
    while (dia <= qtd) {
      lista.push({ dia: dia, falta: true });
      dia = dia + 1;
    }
    return lista;
  }

  salvar(): void {
    this.lancamentoService.salvar(this.listaLancamentos).subscribe();
  }
  
  irParaAluno() {
    this.router.navigate(['/aluno']);
  }

  irParaProfessor() {
    this.router.navigate(['/professor']);
  }

}
