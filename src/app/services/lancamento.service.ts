import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Lancamento } from '../models/lancamento.model';
import { Observable, forkJoin } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LancamentoService {

  private apiUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  salvar(lista: Lancamento[]): Observable<any[]> {

    var requisicoes: Observable<any>[] = [];
    var total = lista.length;
    var pos = 0;

    while (pos < total) {

      var item = lista[pos];

      var alunoId = item.aluno.id;
      var disciplinaId = item.disciplina.id;

      // Contar faltas bimestre 1
      var faltas1 = 0;
      var i = 0;
      while (i < item.faltas.bimestre1.length) {
        if (item.faltas.bimestre1[i].falta === true) {
          faltas1 = faltas1 + 1;
        }
        i = i + 1;
      }

      // Contar faltas bimestre 2
      var faltas2 = 0;
      var j = 0;
      while (j < item.faltas.bimestre2.length) {
        if (item.faltas.bimestre2[j].falta === true) {
          faltas2 = faltas2 + 1;
        }
        j = j + 1;
      }

      requisicoes.push(
        this.http.put(
          this.apiUrl + "/aluno/" + alunoId + "/disciplina/" + disciplinaId + "/1bim",
          {
            nota1Bim: item.notas.bimestre1,
            faltas1Bim: faltas1
          }
        )
      );

      requisicoes.push(
        this.http.put(
          this.apiUrl + "/aluno/" + alunoId + "/disciplina/" + disciplinaId + "/2bim",
          {
            nota2Bim: item.notas.bimestre2,
            faltas2Bim: faltas2
          }
        )
      );

      pos = pos + 1;
    }

    return forkJoin(requisicoes);
  }
}
