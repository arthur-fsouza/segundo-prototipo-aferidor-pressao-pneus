//feito com ajuda da IA

const requisitos = [
    {
        id: "RF001",
        categoria: "Funcionamento",
        nome: "Botão de liga e desliga",
        versao: "1.0",
        prioridade: "Essencial",
        data: "22/11/2026",
        autor: "Arthur Ferreira,<br>João Pedro.",
        entrada: "Pulso digital do Botão de on/off ",
        saida: "Chamada da função esp_deep_sleep_start() e desligamento do backlight da tela.",
        descricao: "O sistema deverá ter um botão que seja capaz de ligar e desligar o aparelho, visando a economia de energia e maior tempo de vida. Este processo ocorrerá com o sistema de deep sleep do próprio ESP32, além de desligar a tela utilizada.."
    },
    {
        id: "RF002",
        categoria: "Detecção",
        nome: "Aferir pressão de pneus",
        versao: "1.0",
        prioridade: "Essencial",
        data: "22/11/2026",
        autor: "Arthur Ferreira,<br>João Pedro.",
        entrada: "Dados medidos pelo SMP3011 ",
        saida: "Sinal analógico do sensor SMP3011 ",
        descricao: "O sistema deve ser capaz de aferir a pressão interna de pneus automotivos, através de um sensor SMP3011. "
    },
      {
        id: "RF003",
        categoria: "Detecção",
        nome: "Aferir temperatura de pneus",
        versao: "1.0",
        prioridade: "Essencial",
        data: "22/11/2026",
        autor: "Arthur Ferreira,<br>João Pedro.",
        entrada: "Impactos leves, quedas e variação térmica ambiente",
        saida: "Proteção mecânica e térmica dos componentes internos",
        descricao: "O sistema deve ser capaz de aferir a temperatura interna de pneus automotivos, através de um sensor SMP3011."
    },
      {
        id: "RF004",
        categoria: "Detecção",
        nome: "Sistema de mudança de MODO ",
        versao: "1.0",
        prioridade: "Desejável",
        data: "22/11/2026",
        autor: "Arthur Ferreira,<br>João Pedro.",
        entrada: "Sinal digital de um botão ",
        saida: "Mudança no estado da função alternar_modo() ",
        descricao: "A partir de um push button, o sistema deve ser capaz de realizar uma troca de modo. Esta troca inclui mudanças na conversão dos dados aferidos pelo sensor SMP3011 e na parte gráfica do LCD (incluindo linguagem). "
    },
      {
        id: "RF008",
        categoria: "Visualização",
        nome: "Painel LCD para amostra de dado",
        versao: "1.0",
        prioridade: "Essencial",
        data: "22/11/2026",
        autor: "Arthur Ferreira,<br>João Pedro.",
        entrada: "Dados dos sensores + código utilizando a biblioteca LVGL ",
        saida: "Interface gráfica ",
        descricao: "O sistema deve ser capaz de mostrar graficamente os dados aferidos pelo sensor SMP3011 em uma tela de LCD (modelo utilizado: st7789), além de outros dados como: Modo selecionado (LATAM, EUA ou EURO), barra indicativa de condição de pressão + faixa ideal e Monitor de Status de condição da pressão. "
    },
      {
        id: "RNF006",
        categoria: "Experiencia de usuário",
        nome: "Código Fluido (sem interrupções de código)",
        versao: "1.0",
        prioridade: "Essencial",
        data: "22/11/2026",
        autor: "Arthur Ferreira,<br>João Pedro.",
        entrada: ".",
        saida: "Vezes que o código chama uma interrupção no mínimo e sem travamentos em um tempo de resposta inferior a 100ms.",
        descricao: "Para garantir que não haja nenhum erro de leitura ou de comunicação com o usuário, o sistema deve rodar em um código sem interrupções."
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
            <td colspan="3">${req.entrada}</td>
        </tr>
        <tr>
            <th>Saída</th>
            <td colspan="3">${req.saida}</td>
        </tr>
        <tr>
            <th>Descrição</th>
            <td colspan="3">${req.descricao}</td>
        </tr>
    </table>
`).join("");

