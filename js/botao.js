const botao = document.getElementById('trocar-tema'); // corresponde ao botão
botao.addEventListener('click', function () { // aqui captura o click
    // Troca a classe 'tema-escuro' no body
    document.body.classList.toggle('tema-escuro');
    /* aqui ele pensa da seguinte forma, olha
    vai ver se o body tem a classe tema-escuro
    se tiver blz remove se nao tiver blz adiciona */
});

// Botão do Portfólio
const abrirPortfolio = document.getElementById("abrir-portfolio"); // corresponde ao botão

abrirPortfolio.addEventListener("click", function (event) {
    event.preventDefault(); // impede o link de abrir a pasta direto

    // Abre uma nova janela
    const novaJanela = window.open("", "Portfólio", "width=1020,height=800");

    // Conteúdo da galeria (usando as imagens da pasta joias)
    // Adicionei estilo básico para melhorar a aparência
    novaJanela.document.write(` 
        <!DOCTYPE html>
        <html lang="pt-br">
        <head>
            <meta charset="UTF-8">
            <title>Portfólio</title>
            <style>
             body {
                    font-family: Arial, sans-serif;
                    text-align: center;
                    background-color: #f9f9f9;
                    margin: 0;
                    padding: 20px;
                    
                    /* Essencial para que o padding não estoure a janela */
                    box-sizing: border-box; 
                    
                    /* FORÇA a barra de rolagem na janela inteira */
                    overflow-y: scroll; 
                }
                h1 {
                    margin-bottom: 20px;
                }
                .galeria {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 15px;
                    justify-content: center;
                    padding: 10px;
                    /* Não tem mais max-height ou overflow-y aqui */
                }
                /* ... estilos de .galeria img ... */
                .galeria img {
                    width: 220px;
                    height: auto;
                    border-radius: 10px;
                    box-shadow: 0 2px 6px rgba(0,0,0,0.2);
                    transition: transform 0.3s;
                }
                .galeria img:hover {
                    transform: scale(1.1);
                }
            </style>
        </head>
        <body>
            <h1></h1>
            <div class="galeria">
                <img src="joias/correntinha-1.jpg" alt="correntinha 1">
                <img src="joias/correntinha-2.jpg" alt="correntinha 2">
                <img src="joias/correntinha-3.jpg" alt="correntinha 3">
                <img src="joias/correntinha-4.jpg" alt="correntinha 4">
                <img src="joias/correntinha-5.jpg" alt="correntinha 5">
                <img src="joias/correntinha-6.jpg" alt="correntinha 6">
                <img src="joias/correntinha-7.jpg" alt="correntinha 7">
                <img src="joias/correntinha-8.jpg" alt="correntinha 8">
                <img src="joias/correntinha-9.jpg" alt="correntinha 9">
                <img src="joias/correntinha-10.jpg" alt="correntinha 10">
                <img src="joias/correntinha-11.jpg" alt="correntinha 11">
                <img src="joias/correntinha-12.jpg" alt="correntinha 12">
                <img src="joias/correntinha-13.jpg" alt="correntinha 13">
                <img src="joias/correntinha-14.jpg" alt="correntinha 14">
                <img src="joias/correntinha-15.jpg" alt="correntinha 15">
                <img src="joias/correntinha-16.jpg" alt="correntinha 16">
                <img src="joias/correntinha-17.jpg" alt="correntinha 17">
                <img src="joias/correntinha-18.jpg" alt="correntinha 18">
                <img src="joias/correntinha-19.jpg" alt="correntinha 19">
                <img src="joias/correntinha-20.jpg" alt="correntinha 20">
                <img src="joias/correntinha-21.jpg" alt="correntinha 21">
                <img src="joias/correntinha-22.jpg" alt="correntinha 22">
                <img src="joias/correntinha-23.jpg" alt="correntinha 23">
                <img src="joias/correntinha-24.jpg" alt="correntinha 24">
            </div>
        </body>
        </html>
    `);
});
