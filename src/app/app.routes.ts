import { Routes } from '@angular/router';
import { DisciplinaComponent } from './disciplina/disciplina.component';
import { ProfessorComponent } from './professor/professor.component';
import { AlunoComponent } from './aluno/aluno.component';
import { LancamentoComponent } from './lancamento/lancamento.component';


export const routes: Routes = [
    { path: '', component: DisciplinaComponent },
    { path: 'professor', component: ProfessorComponent },
    { path: 'aluno', component: AlunoComponent },
    {path: 'lancamento', component: LancamentoComponent,}
];
