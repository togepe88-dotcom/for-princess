const mensagem = `

Querida princesa...

Tem uma coisa que eu nunca te falei direito.

Quando te conheci, eu não estava procurando ninguém.

Por muito tempo eu simplesmente não me importei em conhecer alguém de verdade.

E então você apareceu.

Aos poucos, sem perceber, você foi ocupando um espaço que antes estava vazio.

Me acostumei com as nossas conversas.

Com as nossas brincadeiras.

Com as nossas jogatinas.

Com as nossas ligações.

E com os sorrisos que você me arrancava sem nem tentar.

Graças a você, muitos dias ficaram mais leves.

Mais divertidos.

Mais felizes.

Confesso que esse tempo mais distante me afetou um pouco.

Mas não porque eu tenha deixado de entender você.

E sim porque pessoas importantes fazem falta.

Ainda assim, eu aprendi que algumas pessoas continuam especiais mesmo quando não estão presentes o tempo todo.

A vida muda.

As rotinas mudam.

Eu me formei.

Talvez eu não consiga mais te ver com a mesma frequência de antes.

Mas existe uma coisa que continua exatamente igual.

O carinho que eu sinto por você.

Porque ele nunca dependeu da frequência das mensagens.

Ele nasceu pela pessoa que você é.

E isso não mudou.

Obrigado por cada conversa.

Por cada risada.

Por cada momento.

Obrigado por ter tornado meu ano melhor.

Porque depois de tanto tempo sem me importar em conhecer alguém...

você apareceu.

E me fez perceber que talvez eu só não tivesse encontrado a pessoa certa para admirar.

Eu estava pensando esses dias que sinto falta de quando você me contava mais sobre as coisas que aconteciam na sua vida.

Não é uma cobrança, de verdade.

Acho que é só porque eu gostava de me sentir um pouco mais presente nos seus dias.

Pode ter certeza que todos os dias, e toda hora, penso em você, posso não mandar mensagens como antes por termos afastado um pouco,

Mas sempre que me posso, coloco uma playlist pra escutar, só pra viajar na imaginação, como se estivesse perto de mim nessa hora

E ultimamente, tenho sonhado muito com agente conversando pelo celular. 

É algo que não sei explicar ao certo, mas não queria acordar nunca.

e desculpa por alguns momentos meio "Cringe" 😊, é a primeira vez que demonstro algo de coração 

Sempre guardei tudo pra mim, e nunca tive ninguém assim pra conversar ou me "abrir" como converso com voçê, sei que as vezes elogio demais

ou falo demais, mas é porque me sinto confortável ali, e acabo me esquecendo até que existem limites.

Existe um motivo para essa música estar tocando.

Um dia eu ouvi ela enquanto via um stories seu.

E desde então, toda vez que ela toca, a primeira coisa que me vem à mente são os seus olhos.

Então achei justo deixá-la tocar aqui.

Porque seria estranho escrever uma carta sobre alguém importante sem colocar uma música que me faz pensar nela.

❤️

`;

const envelope = document.getElementById("envelope");
const carta = document.getElementById("carta");
const texto = document.getElementById("texto");
const musica = document.getElementById("musica");

envelope.addEventListener("click", () => {

    envelope.classList.add("open");

    carta.classList.add("show");

    musica.play();

    texto.innerHTML = `
    <div style="
    text-align:center;
    margin-top:120px;
    font-size:clamp(1.5rem,5vw,2.4rem);
    ">
        Antes de começar...
        <br><br>
        obrigado por ter feito parte do meu ano.
        ❤️
    </div>
    `;

    setTimeout(() => {

        texto.innerHTML = "";

        let i = 0;

        function escrever(){

            if(i < mensagem.length){

                texto.innerHTML += mensagem.charAt(i);

                requestAnimationFrame(() => {

                    carta.scrollTop =
                    carta.scrollHeight;

                });

                let velocidade = 70;

                if(
                    mensagem.charAt(i) === "." ||
                    mensagem.charAt(i) === "," ||
                    mensagem.charAt(i) === "\n"
                ){
                    velocidade = 220;
                }

                i++;

                setTimeout(escrever, velocidade);
            }
        }

        escrever();

    }, 4500);

},{ once:true });

function criarNeve(){

    const neve =
    document.createElement("div");

    neve.className = "neve";

    neve.innerHTML = "🤍";

    neve.style.left =
    Math.random() * window.innerWidth + "px";

    neve.style.animationDuration =
    (5 + Math.random() * 5) + "s";

    document.body.appendChild(neve);

    setTimeout(() => {

        neve.remove();

    }, 10000);

}

setInterval(criarNeve, 250);