import { Professor } from '../models/professor.model';

export interface Disciplina {
  id: number | null;
  codigo: number | null;   // 👈 AQUI
  nome: string;
  professor: Professor;
  curso: string;
}
