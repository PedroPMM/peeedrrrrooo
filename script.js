function buscarEndereco() {
    let cep = document.getElementById("cep").value;
    if (cep.length === 8) {  // Verifica se o CEP tem 8 caracteres
        let url = `https://viacep.com.br/ws/${cep}/json/`;
        
        fetch(url)
            .then(response => response.json())
            .then(data => {
                if (data.erro) {
                    alert("CEP não encontrado!");
                } else {
                    document.getElementById("logradouro").innerText = `Logradouro: ${data.logradouro}`;
                    document.getElementById("bairro").innerText = `Bairro: ${data.bairro}`;
                    document.getElementById("cidade").innerText = `Cidade: ${data.localidade}`;
                    document.getElementById("estado").innerText = `Estado: ${data.uf}`;
                    document.getElementById("cepResultado").innerText = `CEP: ${data.cep}`;
                }
            })
            .catch(error => alert("Erro ao buscar o CEP"));
    } else {
        alert("Por favor, digite um CEP válido com 8 dígitos.");
    }
}