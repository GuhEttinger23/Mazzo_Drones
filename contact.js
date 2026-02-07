
async function submitForm(e) {
  e.preventDefault(); // 1. Impede o envio padrão do navegador

  // IMPORTANTE: SUBSTITUA "SEU_EMAIL_AQUI" PELO SEU ENDEREÇO DE EMAIL REAL
  const formSubmitUrl = "https://formsubmit.co/ajax/mazzodrone@gmail.com<"; 

  const form = e.target;
  const formData = new FormData(form);

  // Adiciona campos de configuração para o FormSubmit (assunto e desativa captcha)
  formData.append('_subject', 'Novo Contato da MAZZO Drones');
  formData.append('_captcha', 'false');
  
  // Opcional: Adiciona um campo de redirecionamento, caso o AJAX falhe (embora a URL acima desative o redirecionamento)
  formData.append('_next', 'https://seusite.com.br/agradecimento.html'); 

  try {
    // 2. Envia os dados do formulário usando a API Fetch
    const response = await fetch(formSubmitUrl, {
      method: 'POST',
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      // 3. Sucesso: Mostra mensagem e limpa o formulário
      alert('Sua solicitação foi enviada com sucesso! Em breve, entraremos em contato.');
      form.reset(); 
    } else {
      // 4. Erro na API do FormSubmit
      alert('Erro ao enviar a solicitação. Por favor, verifique os campos e tente novamente.');
    }
  } catch (error) {
    // 5. Erro de rede
    console.error('Erro de rede ou na API:', error);
    alert('Ocorreu um erro inesperado. Verifique sua conexão e tente novamente.');
  }
}