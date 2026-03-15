# Simulador de Epidemia

Este projeto implementa um simulador de propagação de epidemias baseado no modelo SIR (Suscetível, Infectado, Recuperado) em duas versões: uma em C para linha de comando e outra em HTML/CSS/JavaScript para interface web interativa.

## Modelo SIR

- **S (Suscetível)**: Indivíduos que podem ser infectados.
- **I (Infectado)**: Indivíduos que transmitem a doença.
- **R (Recuperado)**: Indivíduos imunes após a infecção.

## Versões

### 1. Versão em C (`c_version/`)

Executada no terminal. Representa a população como uma matriz de inteiros (0=S, 1=I, 2=R).

**Como executar:**
```bash
gcc main.c -o simulador
./simulador
```

### 2. Versão Web (`web_version/`)

Interface visual interativa com células coloridas (verde=S, vermelho=I, cinza=R).

Abra `index.html` em um navegador.

## Funcionalidades

- Seleção de população (tamanho da matriz).
- Escolha do paciente zero.
- Parâmetros: taxa de contágio, tempo de recuperação.
- Simulação por turnos com atualização de estados.
- Estatísticas e visualização.

## Extras Opcionais

- Vacinação.
- Alteração de parâmetros em tempo real.
- Exportação de dados.

## Aprendizados

- Manipulação de matrizes e arrays.
- Loops e condicionais para simulações.
- Probabilidades e lógica de propagação.
- Visualização de dados em terminal e web.
- Comparação entre C e front-end web.