function calcularNivel(vitorias, derrotas) {
    const saldo = vitorias - derrotas;
    let nivel;
    
    if (vitorias < 10) {
        nivel = "Ferro";
    } else if (vitorias >= 11 && vitorias <= 20) {
        nivel = "Bronze";
    } else if (vitorias >= 21 && vitorias <= 50) {
        nivel = "Prata";
    } else if (vitorias >= 51 && vitorias <= 80) {
        nivel = "Ouro";
    } else if (vitorias >= 81 && vitorias <= 90) {
        nivel = "Diamante";
    } else if (vitorias >= 91 && vitorias <= 100) {
        nivel = "Lendário";
    } else {
        nivel = "Imortal";
    }
    
    return { saldo, nivel };
}

function main() {
    const readline = require('readline').createInterface({
        input: process.stdin,
        output: process.stdout
    });
    
    console.log("=== CALCULADORA DE PARTIDAS RANKEADAS ===");
    console.log();
    
    function calcular() {
        readline.question('Digite a quantidade de vitórias: ', (vitoriasInput) => {
            const vitorias = parseInt(vitoriasInput);
            
            if (isNaN(vitorias) || vitorias < 0) {
                console.log("Erro: Digite um número válido para vitórias.\n");
                calcular();
                return;
            }
            
            readline.question('Digite a quantidade de derrotas: ', (derrotasInput) => {
                const derrotas = parseInt(derrotasInput);
                
                if (isNaN(derrotas) || derrotas < 0) {
                    console.log("Erro: Digite um número válido para derrotas.\n");
                    calcular();
                    return;
                }
                
                const resultado = calcularNivel(vitorias, derrotas);
                console.log(`\nO Herói tem saldo de ${resultado.saldo} está no nível de ${resultado.nivel}\n`);
                
                readline.question('Deseja calcular outro nível? (s/n): ', (resposta) => {
                    if (resposta.toLowerCase() === 's') {
                        console.log();
                        calcular();
                    } else {
                        console.log("Programa encerrado. Até mais!");
                        readline.close();
                    }
                });
            });
        });
    }
    
    calcular();
}

function calculadoraSimples(vitorias, derrotas) {
    const saldo = vitorias - derrotas;
    let nivel;
    
    if (vitorias < 10) {
        nivel = "Ferro";
    } else if (vitorias >= 11 && vitorias <= 20) {
        nivel = "Bronze";
    } else if (vitorias >= 21 && vitorias <= 50) {
        nivel = "Prata";
    } else if (vitorias >= 51 && vitorias <= 80) {
        nivel = "Ouro";
    } else if (vitorias >= 81 && vitorias <= 90) {
        nivel = "Diamante";
    } else if (vitorias >= 91 && vitorias <= 100) {
        nivel = "Lendário";
    } else {
        nivel = "Imortal";
    }
    
    console.log(`O Herói tem saldo de ${saldo} está no nível de ${nivel}`);
}

if (require.main === module) {
    main();
}

module.exports = { calcularNivel, calculadoraSimples };
        

