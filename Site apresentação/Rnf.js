//feito com a ajuda da IA

const requisitos = [  
   {
            id: "RF001",
            categoria: "Segurança + construção ",
            nome: "Encapsulamento de ABS ",
            versao: "1.0",
            prioridade: "Essencial",
            data: "22/11/2026",
            autor: "Arthur Ferreira,<br>João Pedro.",
            Métrica: "Suportar quedas de até 1m e temperatura de até 60°C sem danos estruturais.",
            descricao: "Para garantir que o sistema se mantenha seguro contra quedas ou batidas leves e temperaturas moderadas, foi pensado um encapsulamento feito de ABS. "
        },
        {
            id: "RNF002",
            categoria: "Construção + confiabilidade ",
            nome: "Bico com mangueira + caixa de pressão ",
            versao: "1.0",
            prioridade: "Essencial",
            data: "22/11/2026",
            autor: "Arthur Ferreira,<br>João Pedro.",
            Metrica: "Perda de pressão inferior a 0,2 PSI por segundo durante 10 segundos sob pressão de teste de bancada (até 17 PSI, gerada com seringa de 10 ml). ",
            descricao: "Para garantir que a pressão seja coletada, transmitida e não vaze, o sistema deve possuir um bico com mangueira de alta qualidade, acoplados a uma câmara/caixa de pressão com O-Ring que serão adequadamente conectados ao sensor SMP3011."
        },

];



const container = document.getElementById("lista-requisitos");
container.innerHTML = requisitos.map(req => `
    <table class="tabela-requisito">
        <tr>
            <th>Identificador</th>
            <td><strong>${req.id}</strong></td>
            <th>Categoria</th>
            <td>${req.categoria}</td>
        </tr>
        <tr>
            <th>Nome</th>
            <td colspan="3">${req.nome}</td>
        </tr>
        <tr>
            <th>Versão</th>
            <td>${req.versao}</td>
            <th>Prioridade</th>
            <td>${req.prioridade}</td>
        </tr>
        <tr>
            <th>Data de criação</th>
            <td>${req.data}</td>
            <th>Autor</th>
            <td>${req.autor}</td>
        </tr>
        <tr>
            <th>Entrada</th>
            <td colspan="3">${req.Métrica}</td>
        </tr>
        <tr>
            <th>Descrição</th>
            <td colspan="3">${req.descricao}</td>
        </tr>
    </table>
`).join("");
