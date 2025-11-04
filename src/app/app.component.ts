import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AlunoComponent } from '../app/aluno/aluno.component';

@Component({
  selector: 'app-root',
  imports: [ AlunoComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'cadastro-alunos';
}
