/* =========================
   ABRIR VÍDEO
========================= */

function abrirVideo(
    caminhoVideo,
    nomeProduto
) {


    // Pega os elementos da página

    const modal =
        document.getElementById(
            "modalVideo"
        );


    const video =
        document.getElementById(
            "videoProduto"
        );


    const titulo =
        document.getElementById(
            "tituloVideo"
        );



    // Define o título

    titulo.textContent =
        "Vídeo — " +
        nomeProduto;



    // Para qualquer vídeo anterior

    video.pause();


    // Remove o vídeo anterior

    video.removeAttribute(
        "src"
    );


    video.load();



    // Coloca o novo vídeo

    video.src =
        caminhoVideo;



    // Mostra o modal

    modal.classList.add(
        "ativo"
    );



    // Carrega o vídeo

    video.load();



    /*
       Tenta iniciar automaticamente.
       Alguns navegadores podem bloquear
       autoplay com som.
    */

    video.play().catch(
        function () {

            console.log(
                "O navegador bloqueou o autoplay."
            );

        }
    );

}



/* =========================
   FECHAR VÍDEO
========================= */

function fecharVideo() {


    const modal =
        document.getElementById(
            "modalVideo"
        );


    const video =
        document.getElementById(
            "videoProduto"
        );



    // Para o vídeo

    video.pause();



    // Remove o arquivo

    video.removeAttribute(
        "src"
    );


    video.load();



    // Fecha a janela

    modal.classList.remove(
        "ativo"
    );

}



/* =========================
   CLICAR FORA DA JANELA
========================= */

document
    .getElementById("modalVideo")
    .addEventListener(
        "click",
        function (event) {


            /*
              Se clicar no fundo escuro,
              fecha o vídeo.
            */

            if (
                event.target ===
                this
            ) {

                fecharVideo();

            }

        }
    );



/* =========================
   TECLA ESC
========================= */

document.addEventListener(
    "keydown",
    function (event) {


        if (
            event.key === "Escape"
        ) {

            fecharVideo();

        }

    }
);