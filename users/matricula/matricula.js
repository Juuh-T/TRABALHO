// =============================================================
// Função de Validação de CPF (Fora do 'ready')
// =============================================================
function validaCPF(cpf) {
  cpf = cpf.replace(/[^\d]/g, '');
  if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) {
    return false;
  }
  let soma = 0, resto;
  for (let i = 1; i <= 9; i++) soma = soma + parseInt(cpf.substring(i - 1, i)) * (11 - i);
  resto = (soma * 10) % 11;
  if ((resto === 10) || (resto === 11)) resto = 0;
  if (resto !== parseInt(cpf.substring(9, 10))) return false;
  soma = 0;
  for (let i = 1; i <= 10; i++) soma = soma + parseInt(cpf.substring(i - 1, i)) * (12 - i);
  resto = (soma * 10) % 11;
  if ((resto === 10) || (resto === 11)) resto = 0;
  if (resto !== parseInt(cpf.substring(10, 11))) return false;
  return true;
}


// Garante que todo o código só será executado depois que a página estiver pronta.
$(document).ready(function () {

  // --- Garante que todos os checkboxes comecem desmarcados ---
  $('input[type="checkbox"]').prop('checked', false);

  // --- LÓGICA PARA O CAMPO DE DETALHES DE SAÚDE ---
  const campoDetalhes = $('#detalhes-saude');
  const inputTexto = $('#saude');

  $('#saudeSim').on('change', function () {
    if ($(this).is(':checked')) {
      campoDetalhes.slideDown();
    } else {
      campoDetalhes.slideUp();
      inputTexto.val('');
    }
  });

  $('#saudeNao').on('change', function () {
    if ($(this).is(':checked')) {
      campoDetalhes.slideUp();
      inputTexto.val('');
    }
  });

  // --- LÓGICA PARA CHECKBOXES DE SAÚDE (SELEÇÃO ÚNICA) ---
  $('.opcao-saude input[type="checkbox"]').on('change', function () {
    if ($(this).is(':checked')) {
      $('.opcao-saude input[type="checkbox"]').not(this).prop('checked', false);
    }
  });

  // --- LÓGICA PARA MOSTRAR/ESCONDER HORÁRIOS DOS ESPORTES ---
  $('.esporte-checkbox').on('change', function () {
    const horariosCorrespondentes = $(this).closest('.grupo-esporte').find('.horarios-esporte');
    if ($(this).is(':checked')) {
      horariosCorrespondentes.slideDown();
    } else {
      horariosCorrespondentes.slideUp();
      horariosCorrespondentes.find('input.horario').prop('checked', false);
    }
  });

  // =============================================================
  // Máscara de CPF (Formatação automática)
  // =============================================================
  $('#cpf').on('input', function (e) {
    let valor = $(this).val().replace(/\D/g, '');
    valor = valor.substring(0, 11);
    let valorFormatado = '';
    if (valor.length > 9) {
      valorFormatado = valor.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
    } else if (valor.length > 6) {
      valorFormatado = valor.replace(/(\d{3})(\d{3})(\d{1,3})/, '$1.$2.$3');
    } else if (valor.length > 3) {
      valorFormatado = valor.replace(/(\d{3})(\d{1,3})/, '$1.$2');
    } else {
      valorFormatado = valor;
    }
    $(this).val(valorFormatado);
  });

  // =============================================================
  // NOVO: Máscara de Telefone (Formatação automática)
  // =============================================================

  // 1. Criamos a função de máscara de telefone
  // Ela lida com 10 dígitos (fixo) e 11 dígitos (celular)
  const mascaraTelefone = function (e) {
    let valor = $(this).val().replace(/\D/g, '');
    valor = valor.substring(0, 11); // Limita a 11 dígitos
    let len = valor.length;

    if (len === 0) {
      $(this).val('');
      return;
    }

    // Este bloco aplica a máscara (XX) XXXX-XXXX ou (XX) XXXXX-XXXX
    // e se ajusta automaticamente se o usuário apagar ou digitar
    if (len > 10) { // 11 dígitos -> (XX) XXXXX-XXXX
      valor = valor.replace(/^(\d{2})(\d{5})(\d{1,4})/, '($1) $2-$3');
    } else if (len > 6) { // 7 a 10 dígitos -> (XX) XXXX-XXXX
      valor = valor.replace(/^(\d{2})(\d{4})(\d{1,4})/, '($1) $2-$3');
    } else if (len > 2) { // 3 a 6 dígitos -> (XX) XXXX
      valor = valor.replace(/^(\d{2})(\d{1,4})/, '($1) $2');
    } else { // 1 ou 2 dígitos -> (XX
      valor = valor.replace(/^(\d{1,2})/, '($1');
    }

    $(this).val(valor);
  };


  // 2. Aplicamos a função aos seus campos de telefone
  // *** Troque '#telefone' e '#telefone-emergencia' se seus IDs forem outros ***
  $('#telefone').on('input', mascaraTelefone);
  $('#telefone-emer').on('input', mascaraTelefone);


  // =============================================================
  // Validação de CPF no Envio do Formulário
  // (Requer que seu <form> tenha id="formCadastro")
  // =============================================================
  $('#formCadastro').on('submit', function (e) {
    const cpfInput = $('#cpf');
    if (cpfInput.length > 0) {
      let cpf = cpfInput.val();
      if (!validaCPF(cpf)) {
        alert("CPF inválido. Por favor, verifique os dados.");
        e.preventDefault(); // Impede o envio do formulário
      }
    }
  });

});

// =============================================================
// Validação NO ENVIO do Formulário (Idade e CPF)
// =============================================================
$('#formMatricula').on('submit', function (e) { // <== ID do seu formulário

  // --- VALIDAÇÃO DE IDADE ---
  // (Usa o ID "int" do seu campo de idade)
  const idadeInput = $('#int');

  if (idadeInput.length > 0) { // Verifica se o campo de idade existe

    // Pega o valor e converte para um número. 
    // Se estiver vazio, parseInt vira NaN (Não é um Número).
    const idade = parseInt(idadeInput.val(), 10);

    // Verifica se o valor não é um número (isNaN) ou se é menor que 18
    if (isNaN(idade) || idade < 18) {
      alert("Você precisa ter no mínimo 18 anos para se cadastrar.");
      e.preventDefault(); // Impede o envio do formulário
      return; // Para a execução aqui
    }
  }
});