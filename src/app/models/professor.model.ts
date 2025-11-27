export interface Professor {
  id: number | null;   // agora funciona sem id=0 e sem usar ?
  nome: string;
  matricula: number;
  cpf: string;
  dtAdmissao: string;
}
