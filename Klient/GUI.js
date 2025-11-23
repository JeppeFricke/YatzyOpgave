import {AppFacade} from "./Facade.js";

document.addEventListener("DOMContentLoaded", async () => {
    const app = new AppFacade();

    const terninger = document.querySelectorAll('.terning')
    const turn = document.getElementById('Turn')
    let roll = document.getElementById('Roll');
    const divResult = document.getElementById('Resultat')

    let hold = await app.getHolds();

    const labels = [
        '1-s', '2-s', '3-s', '4-s', '5-s', '6-s',
        "One pair", "Two pairs", "Three same",
        "Four same", "Full house", "Small straight",
        "Large straight", "Chance", "Yatzy"
    ];

    // Opretter labels og knapper til resultaterne
    for (let i = 0; i < labels.length; i++) {
        divResult.innerHTML += `
            <p>
                <span class="label">${labels[i]}:</span>
                <button class="result">0</button>
            </p>`;
    }

    /*
    Dette gør at for hver terning tilføjer vi en eventlistener der ændrer
    hold til den modsatte værdi ved da ! ændrer det til det modsatte.
    classlist.toggle putter en token på hvilket vi kan bruge i css
    **/
    terninger.forEach((t, i) => {
        t.addEventListener('click', async() => {
            if (!hold[i]) {
                // kun hvis den ikke er låst
                await app.opdHolds(i)
                hold[i] = true;
                t.classList.add('held'); // CSS markerer den som låst
            }
        })
    })

    // Når der trykkes på knap -> rul alle 5 terninger
    roll.addEventListener('click', async () => {
        const data = await app.throwDice();
        // Opdater HTML så terninger viser de rigtige sider
        data.forEach((val, i) => {
            const terningeDiv = document.getElementById("terning" + (i + 1));
            if (hold[i]) {
                terningeDiv.classList.add('held');
            } else
                terningeDiv.className = "terning terning-" + val;
        });

        const throwCount = await app.getThrowcount();
        console.log(throwCount)
        turn.textContent = 'Turn: ' + throwCount;
        roll.disabled = throwCount >= 3;

        await updaterResult(app, divResult, roll, turn, hold)
    });
    await updaterResult(app, divResult, roll, turn, hold)
});

//---------------- Dette er anden div ----------------
async function updaterResult(app, divResult, roll, turn, hold) {
    const resultButton = divResult.querySelectorAll(".result");

    const [results, total, sum, throwCount]
        = await Promise.all([
        app.getResult(),
        app.getTotal(),
        app.getSum(),
        app.getThrowcount()
    ]);

    resultButton.forEach((btn, i) => {
        btn.addEventListener('click', async() => {
            if (btn.disabled) return;

            //kontrollerer om spil er slut og sender til lobby hvis det er
            const resultat = await app.opdPlayerResult(i);
            if(resultat.gameover/*=== true*/){
                window.location.href = '/lobby';
                return;
            }

            // Lås valgt knap permanent
            btn.disabled = true;
            btn.classList.add('locked');

            // Lås alle andre midlertidigt
            resultButton.forEach((r) => {
                if (!r.classList.contains('locked')) {
                    r.disabled = true;
                }
            });

            const result = await app.resetRound();


            hold.fill(false);
            document.querySelectorAll('.terning').forEach(t => {
                t.classList.remove('held');
            });

            roll.disabled = false;
            turn.textContent = 'Turn: ' + result.throwCount;
        });
    });

    // Sætter resultatet ind på div. pladser
    const totalBox = document.querySelector('#totalbox');
    const sumBox = document.querySelector('#sumbox');

    resultButton.forEach((btn, i) => {
        if (!btn.classList.contains('locked')) {
            btn.textContent = String(results[i]);
            totalBox.value = String(total)
            sumBox.value = String(sum);
            btn.disabled = false;
        }
    });
}
