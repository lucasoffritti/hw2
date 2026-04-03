function createWelford() {
    let n = 0;
    let mean = 0;
    let M2 = 0;

    return {
        add(x) {
            n++;
            let delta = x - mean;
            mean += delta / n;
            let delta2 = x - mean;
            M2 += delta * delta2;
        },

        getMean() {
            return mean;
        },

        getVariance() {
            if (n < 2) return 0;
            return M2 / (n - 1);
        }
    };
}

// 🎲 Parte principale
function genera() {
    const w = createWelford();
    const N = 1000;

    for (let i = 0; i < N; i++) {
        let x = Math.random();
        w.add(x);
    }

    document.getElementById("output").innerHTML = `
Numero valori: ${N} <br>
Media: ${w.getMean()} <br>
Varianza: ${w.getVariance()}
    `;
}

// ⚠️ Formula naive
function naiveVariance(data) {
    let n = data.length;
    let sum = 0;
    let sumSq = 0;

    for (let x of data) {
        sum += x;
        sumSq += x * x;
    }

    let mean = sum / n;
    return (sumSq / n) - (mean * mean);
}

// 🔴 Test patologico
function testPatologico() {
    let data = [];
    let base = 1e12;

    // Sequenza problematica: numeri enormi con piccole differenze
    for (let i = 0; i < 10; i++) {
        let epsilon = (i % 2 === 0) ? 1 : -1;
        data.push(base + epsilon);
    }

    const w = createWelford();
    for (let x of data) {
        w.add(x);
    }

    let naive = naiveVariance(data);
    let welford = w.getVariance();

    document.getElementById("test").innerHTML = `
Sequenza: ${data.join(", ")} <br><br>

Varianza naive: ${naive} <br>
Varianza Welford: ${welford} <br><br>

Valore atteso ≈ 1
    `;

    console.log("Naive:", naive);
    console.log("Welford:", welford);
}