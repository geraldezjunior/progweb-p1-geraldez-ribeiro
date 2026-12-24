// Dados de exemplo: só entram quando o banco está vazio.
// No plano grátis do Render o arquivo do banco é apagado a cada reinício;
// sem isto a API voltaria sem nenhum jogador.
// Passa pelos services, então os exemplos obedecem às mesmas regras da API.
import * as jogadorService from './services/jogadorService.js';
import * as personagemService from './services/personagemService.js';

export function semear() {
  if (jogadorService.listar().length > 0) return;

  const maria = jogadorService.criar({ nome: 'Maria', nick: 'maria_x' });
  const bruno = jogadorService.criar({ nome: 'Bruno', nick: 'bruno99' });
  jogadorService.criar({ nome: 'Carla', nick: 'carla' }); // sem personagens, de propósito

  personagemService.criar({ nome: 'Merlin', classe: 'mago', nivel: 12, jogadorId: maria.id });
  personagemService.criar({ nome: 'Thorin', classe: 'guerreiro', nivel: 8, jogadorId: maria.id });
  personagemService.criar({ nome: 'Conan', classe: 'guerreiro', nivel: 20, jogadorId: bruno.id });
}
