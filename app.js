// app.js — Nexus login/cadastro

// estado global simples
var abaAtual  = 'entrar';
var aceitouTermo = false;

// inicia o rodapé da aba
atualizarRodape();

// ── troca de aba ─────────────────────────────

function trocarAba(qual) {
  if (qual === abaAtual) return;

  var sEntrar = document.getElementById('secaoEntrar');
  var sCriar  = document.getElementById('secaoCriar');
  var pill    = document.getElementById('abaPill');
  var btnEnt  = document.getElementById('abaEntrar');
  var btnCri  = document.getElementById('abaCriar');
  var telaOk  = document.getElementById('telaOk');

  sEntrar.classList.remove('ativa', 'da-esquerda');
  sCriar.classList.remove('ativa', 'da-esquerda');
  telaOk.classList.remove('visivel');

  // força reflow pra animação reiniciar direitinho
  void sEntrar.offsetWidth;

  if (qual === 'entrar') {
    sEntrar.classList.add('ativa', 'da-esquerda');
    pill.classList.remove('direita');
    btnEnt.classList.add('ativa');
    btnCri.classList.remove('ativa');
  } else {
    sCriar.classList.add('ativa');
    pill.classList.add('direita');
    btnCri.classList.add('ativa');
    btnEnt.classList.remove('ativa');
  }

  abaAtual = qual;
  atualizarRodape();
}

function atualizarRodape() {
  var el = document.getElementById('rodapeLink');
  if (abaAtual === 'entrar') {
    el.innerHTML = 'Não tem conta? <button onclick="trocarAba(\'criar\')">Criar conta grátis</button>';
  } else {
    el.innerHTML = 'Já tem conta? <button onclick="trocarAba(\'entrar\')">Fazer login</button>';
  }
}

// ── ver/esconder senha ────────────────────────

function verSenha(inputId, btn) {
  var inp = document.getElementById(inputId);
  var visivel = inp.type === 'text';

  inp.type = visivel ? 'password' : 'text';

  // troca ícone
  btn.innerHTML = visivel
    ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>'
    : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24M1 1l22 22"/></svg>';
}

// ── máscara de telefone ───────────────────────

function mascaraFone(el) {
  var digits = el.value.replace(/\D/g, '').substring(0, 11);
  var v = digits;

  if (v.length > 10)     v = v.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');
  else if (v.length > 6) v = v.replace(/^(\d{2})(\d{4})(\d+)$/,   '($1) $2-$3');
  else if (v.length > 2) v = v.replace(/^(\d{2})(\d+)$/,          '($1) $2');
  else if (v.length > 0) v = v.replace(/^(\d+)$/,                 '($1');

  el.value = v;
}

// ── força da senha ────────────────────────────

function forcaSenha(inp) {
  var barra = document.getElementById('barraForca');
  var fill  = document.getElementById('barraFill');
  var val   = inp.value;

  barra.classList.toggle('visivel', val.length > 0);
  if (!val) return;

  var pts = 0;
  if (val.length >= 8)          pts++;
  if (val.length >= 12)         pts++;
  if (/[A-Z]/.test(val))        pts++;
  if (/[0-9]/.test(val))        pts++;
  if (/[^a-zA-Z0-9]/.test(val)) pts++;

  var larguras = [0, 20, 40, 60, 80, 100];
  var cores    = ['', '#e06060', '#e09060', '#d4c040', '#80c060', '#60c090'];

  fill.style.width      = larguras[pts] + '%';
  fill.style.background = cores[pts];
}

// ── checkbox de termos ────────────────────────

function alternarAceite() {
  aceitouTermo = !aceitouTermo;
  document.getElementById('checkBox').classList.toggle('marcado', aceitouTermo);
  document.getElementById('inputAceite').checked = aceitouTermo;
  if (aceitouTermo) esconderErro('erroAceite');
}

// ── modal de termos ───────────────────────────

function abrirTermos() {
  document.getElementById('modalFundo').classList.add('aberto');
  document.body.style.overflow = 'hidden';
}

function fecharTermos(e) {
  // se veio de click no fundo, só fecha se clicou no overlay mesmo
  if (e && e.target !== document.getElementById('modalFundo')) return;
  document.getElementById('modalFundo').classList.remove('aberto');
  document.body.style.overflow = '';
}

function aceitarTermos() {
  aceitouTermo = true;
  document.getElementById('checkBox').classList.add('marcado');
  document.getElementById('inputAceite').checked = true;
  esconderErro('erroAceite');
  document.getElementById('modalFundo').classList.remove('aberto');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    document.getElementById('modalFundo').classList.remove('aberto');
    document.body.style.overflow = '';
  }
});

// ── helpers de validação ──────────────────────

function emailValido(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

function marcarCampo(id, ok) {
  var el = document.getElementById(id);
  el.classList.toggle('invalido', !ok);
  el.classList.toggle('valido', ok);
}

function mostrarErro(id) {
  document.getElementById(id).classList.add('visivel');
}

function esconderErro(id) {
  document.getElementById(id).classList.remove('visivel');
}

// ── loading no botão ──────────────────────────

function ativarLoading(btnId) {
  document.getElementById(btnId).classList.add('carregando');
}

function desativarLoading(btnId) {
  document.getElementById(btnId).classList.remove('carregando');
}

// ── tela de sucesso ───────────────────────────

function mostrarSucesso(titulo, msg) {
  document.getElementById('secaoEntrar').classList.remove('ativa');
  document.getElementById('secaoCriar').classList.remove('ativa');

  var abas = document.getElementById('abas');
  abas.style.opacity       = '0';
  abas.style.pointerEvents = 'none';

  document.getElementById('rodapeLink').style.opacity = '0';

  document.getElementById('okTitulo').textContent  = titulo;
  document.getElementById('okMsg').innerHTML        = msg;
  document.getElementById('telaOk').classList.add('visivel');
}

// ── submit login ──────────────────────────────

function submitEntrar() {
  var email = document.getElementById('eEmail').value.trim();
  var senha = document.getElementById('eSenha').value;
  var ok    = true;

  if (!emailValido(email)) {
    marcarCampo('eEmail', false);
    mostrarErro('erroEEmail');
    ok = false;
  } else {
    marcarCampo('eEmail', true);
    esconderErro('erroEEmail');
  }

  if (!senha) {
    marcarCampo('eSenha', false);
    mostrarErro('erroESenha');
    ok = false;
  } else {
    marcarCampo('eSenha', true);
    esconderErro('erroESenha');
  }

  if (!ok) return;

  ativarLoading('btnEntrar');

  setTimeout(function() {
    desativarLoading('btnEntrar');
    mostrarSucesso('Bem-vindo de volta!', 'Acesso realizado com sucesso.<br>Redirecionando para o painel...');
  }, 2000);
}

// ── submit cadastro ───────────────────────────

function submitCriar() {
  var nome  = document.getElementById('cNome').value.trim();
  var email = document.getElementById('cEmail').value.trim();
  var nasc  = document.getElementById('cNasc').value;
  var fone  = document.getElementById('cFone').value;
  var senha = document.getElementById('cSenha').value;
  var ok    = true;

  // nome completo (pelo menos duas palavras)
  if (nome.split(' ').filter(Boolean).length < 2) {
    marcarCampo('cNome', false);
    mostrarErro('erroCNome');
    ok = false;
  } else {
    marcarCampo('cNome', true);
    esconderErro('erroCNome');
  }

  if (!emailValido(email)) {
    marcarCampo('cEmail', false);
    mostrarErro('erroCEmail');
    ok = false;
  } else {
    marcarCampo('cEmail', true);
    esconderErro('erroCEmail');
  }

  if (!nasc) {
    marcarCampo('cNasc', false);
    mostrarErro('erroCNasc');
    ok = false;
  } else {
    marcarCampo('cNasc', true);
    esconderErro('erroCNasc');
  }

  var digitos = fone.replace(/\D/g, '');
  if (digitos.length < 10) {
    marcarCampo('cFone', false);
    mostrarErro('erroCFone');
    ok = false;
  } else {
    marcarCampo('cFone', true);
    esconderErro('erroCFone');
  }

  if (senha.length < 8) {
    marcarCampo('cSenha', false);
    mostrarErro('erroCSenha');
    ok = false;
  } else {
    marcarCampo('cSenha', true);
    esconderErro('erroCSenha');
  }

  if (!aceitouTermo) {
    mostrarErro('erroAceite');
    ok = false;
  }

  if (!ok) return;

  ativarLoading('btnCriar');

  setTimeout(function() {
    desativarLoading('btnCriar');
    mostrarSucesso('Conta criada!', 'Bem-vindo ao Portal Nexus.<br>Redirecionando para o seu painel...');
  }, 2200);
}
