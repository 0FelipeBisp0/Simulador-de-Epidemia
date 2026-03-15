document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('grid');
    const ctx = canvas.getContext('2d');
    const chartCanvas = document.getElementById('chart');
    const chartCtx = chartCanvas.getContext('2d');

    let tamanho = 10;
    let taxaContagio = 0.3;
    let tempoRecuperacao = 5;
    let matriz = [];
    let tempoInfecao = [];
    let turno = 0;
    let running = false;
    let intervalId;

    // Estados: 0 = S, 1 = I, 2 = R
    const cores = ['green', 'red', 'gray'];

    // Dados para gráfico
    let dadosS = [];
    let dadosI = [];
    let dadosR = [];
    let chart;

    // Inicializar matriz
    function inicializarMatriz() {
        matriz = Array(tamanho).fill().map(() => Array(tamanho).fill(0));
        tempoInfecao = Array(tamanho).fill().map(() => Array(tamanho).fill(0));
        // Paciente zero no centro
        const centro = Math.floor(tamanho / 2);
        matriz[centro][centro] = 1;
        tempoInfecao[centro][centro] = 1;
    }

    // Desenhar grid
    function desenharGrid() {
        const cellSize = canvas.width / tamanho;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let x = 0; x < tamanho; x++) {
            for (let y = 0; y < tamanho; y++) {
                ctx.fillStyle = cores[matriz[x][y]];
                ctx.fillRect(y * cellSize, x * cellSize, cellSize, cellSize);
                ctx.strokeRect(y * cellSize, x * cellSize, cellSize, cellSize);
            }
        }
    }

    // Contar estados
    function contarEstados() {
        let s = 0, i = 0, r = 0;
        for (let x = 0; x < tamanho; x++) {
            for (let y = 0; y < tamanho; y++) {
                if (matriz[x][y] === 0) s++;
                else if (matriz[x][y] === 1) i++;
                else r++;
            }
        }
        document.getElementById('s-count').textContent = s;
        document.getElementById('i-count').textContent = i;
        document.getElementById('r-count').textContent = r;
        document.getElementById('turno').textContent = turno;

        // Atualizar dados do gráfico
        dadosS.push(s);
        dadosI.push(i);
        dadosR.push(r);
    }

    // Verificar vizinhos infectados
    function vizinhosInfectados(x, y) {
        let infectados = 0;
        for (let dx = -1; dx <= 1; dx++) {
            for (let dy = -1; dy <= 1; dy++) {
                if (dx === 0 && dy === 0) continue;
                const nx = x + dx, ny = y + dy;
                if (nx >= 0 && nx < tamanho && ny >= 0 && ny < tamanho && matriz[nx][ny] === 1) {
                    infectados++;
                }
            }
        }
        return infectados;
    }

    // Atualizar simulação
    function atualizarSimulacao() {
        const novaMatriz = matriz.map(row => [...row]);
        for (let x = 0; x < tamanho; x++) {
            for (let y = 0; y < tamanho; y++) {
                if (matriz[x][y] === 1) {
                    tempoInfecao[x][y]++;
                    if (tempoInfecao[x][y] >= tempoRecuperacao) {
                        novaMatriz[x][y] = 2;
                    }
                } else if (matriz[x][y] === 0) {
                    const vizInf = vizinhosInfectados(x, y);
                    if (vizInf > 0 && Math.random() < taxaContagio) {
                        novaMatriz[x][y] = 1;
                        tempoInfecao[x][y] = 1;
                    }
                }
            }
        }
        matriz = novaMatriz;
        turno++;
        desenharGrid();
        contarEstados();
        atualizarGrafico();

        // Parar se não há infectados
        if (matriz.flat().filter(cell => cell === 1).length === 0) {
            pararSimulacao();
        }
    }

    // Atualizar gráfico
    function atualizarGrafico() {
        if (!chart) {
            chart = new Chart(chartCtx, {
                type: 'line',
                data: {
                    labels: Array.from({length: dadosS.length}, (_, i) => i),
                    datasets: [
                        { label: 'Suscetíveis', data: dadosS, borderColor: 'green' },
                        { label: 'Infectados', data: dadosI, borderColor: 'red' },
                        { label: 'Recuperados', data: dadosR, borderColor: 'gray' }
                    ]
                },
                options: {
                    responsive: false,
                    scales: {
                        y: { beginAtZero: true }
                    }
                }
            });
        } else {
            chart.data.labels = Array.from({length: dadosS.length}, (_, i) => i);
            chart.data.datasets[0].data = dadosS;
            chart.data.datasets[1].data = dadosI;
            chart.data.datasets[2].data = dadosR;
            chart.update();
        }
    }

    // Iniciar simulação
    document.getElementById('iniciar').addEventListener('click', () => {
        if (!running) {
            tamanho = parseInt(document.getElementById('tamanho').value);
            taxaContagio = parseFloat(document.getElementById('taxaContagio').value);
            tempoRecuperacao = parseInt(document.getElementById('tempoRecuperacao').value);
            inicializarMatriz();
            turno = 0;
            dadosS = []; dadosI = []; dadosR = [];
            desenharGrid();
            contarEstados();
            atualizarGrafico();
            running = true;
            intervalId = setInterval(atualizarSimulacao, 500); // Atualizar a cada 500ms
        }
    });

    // Parar simulação
    document.getElementById('parar').addEventListener('click', pararSimulacao);

    function pararSimulacao() {
        running = false;
        clearInterval(intervalId);
    }

    // Reset
    document.getElementById('reset').addEventListener('click', () => {
        pararSimulacao();
        inicializarMatriz();
        turno = 0;
        dadosS = []; dadosI = []; dadosR = [];
        desenharGrid();
        contarEstados();
        atualizarGrafico();
    });

    // Inicializar
    inicializarMatriz();
    desenharGrid();
    contarEstados();
});
