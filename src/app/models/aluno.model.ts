export interface Aluno {
  id: number | null;    // necessário para salvar notas
  ra: string;
  nome: string;
  dtNascimento: string;
  curso: string;
  cpf: string;
  anoIngreso: number | null;
  periodoAtual: number | null;
}
