    const pages = [...document.querySelectorAll('.page')];
        function switchPage(id) { pages.forEach(p => p.classList.toggle('active', p.id === id)); document.querySelectorAll('[data-page]').forEach(b => b.classList.toggle('active', b.dataset.page === id)); if (id === 'simulation') drawPlot(); }
        document.querySelectorAll('[data-page]').forEach(b => b.addEventListener('click', () => switchPage(b.dataset.page)));
        const canvas = document.getElementById('plot'), ctx = canvas.getContext('2d');
        function chua(a, b, m0, m1) {
            let x = .1, y = 0, z = 0, pts = []; const dt = .005; function g(v) { return m1 * v + .5 * (m0 - m1) * (Math.abs(v + 1) - Math.abs(v - 1)); }
            for (let i = 0; i < 55000; i++) { let dx = a * (y - x - g(x)), dy = x - y + z, dz = -b * y; x += dx * dt; y += dy * dt; z += dz * dt; if (i > 5000 && i % 4 === 0 && Number.isFinite(x) && Number.isFinite(y)) pts.push([x, y]); if (Math.abs(x) > 100 || Math.abs(y) > 100) break; } return pts;
        }
        function drawGrid(c, w, h) { c.fillStyle = '#061d31'; c.fillRect(0, 0, w, h); c.strokeStyle = '#244257'; c.lineWidth = 1; for (let i = 0; i <= 10; i++) { let x = 35 + i * (w - 55) / 10; c.beginPath(); c.moveTo(x, 12); c.lineTo(x, h - 28); c.stroke(); } for (let i = 0; i <= 8; i++) { let y = 12 + i * (h - 40) / 8; c.beginPath(); c.moveTo(35, y); c.lineTo(w - 20, y); c.stroke(); } c.strokeStyle = '#d4e1e9'; c.beginPath(); c.moveTo(35, h / 2); c.lineTo(w - 20, h / 2); c.moveTo(w / 2, 12); c.lineTo(w / 2, h - 28); c.stroke(); }
        function paint(c, pts, w, h) { drawGrid(c, w, h); if (!pts.length) return; let mx = Math.max(2, ...pts.map(p => Math.abs(p[0]))), my = Math.max(2, ...pts.map(p => Math.abs(p[1]))); c.strokeStyle = '#22ed32'; c.lineWidth = 1; c.beginPath(); pts.forEach((p, i) => { let X = w / 2 + p[0] * (w * .43 / mx), Y = h / 2 - p[1] * (h * .40 / my); if (i) c.lineTo(X, Y); else c.moveTo(X, Y) }); c.stroke(); }
        function drawPlot() { let a = +document.getElementById('alpha').value, b = +document.getElementById('beta').value, m0 = +document.getElementById('m0').value, m1 = +document.getElementById('m1').value; let pts = chua(a, b, m0, m1); paint(ctx, pts, canvas.width, canvas.height); let c2 = document.getElementById('plot2'); if (c2) paint(c2.getContext('2d'), pts, c2.width, c2.height); }
        function runSim() { drawPlot(); }
        function resetSim() { document.getElementById('alpha').value = 15.6; document.getElementById('beta').value = 28; document.getElementById('m0').value = -1.143; document.getElementById('m1').value = -.714; drawPlot(); }
        const QUIZ_BANK = {"pre": [{"ans": "b", "correctText": "B. Chaotic electronic signals", "exp": "Correct! Chua’s circuit is the simplest autonomous electronic circuit capable of generating chaotic signals."}, {"ans": "a", "correctText": "A. Chua’s diode (piecewise-linear nonlinear resistor)", "exp": "Correct! Chua’s diode acts as a locally active, piecewise-linear nonlinear resistor essential for chaos."}, {"ans": "c", "correctText": "C. Three (2 capacitors and 1 inductor)", "exp": "Correct! Two capacitors (C1, C2) and one inductor (L) make Chua's circuit a third-order autonomous system."}, {"ans": "c", "correctText": "C. Third order", "exp": "Correct! Three state variables (third order) are the minimum required for chaos in autonomous continuous systems."}, {"ans": "b", "correctText": "B. Piecewise-linear with negative differential resistance", "exp": "Correct! Chua’s diode has a three-segment piecewise-linear V–I curve with negative slopes (m0 and m1)."}, {"ans": "a", "correctText": "A. To supply energy to sustain oscillations against passive losses", "exp": "Correct! Local activity (negative resistance) injects energy into the LC/RC network to offset dissipation in R."}, {"ans": "a", "correctText": "A. High sensitivity to initial conditions", "exp": "Correct! Even tiny differences in initial conditions grow exponentially, making long-term prediction impossible."}, {"ans": "a", "correctText": "A. Two capacitors, one inductor, and one linear resistor", "exp": "Correct! The classic topology consists of C1, C2, L, a linear resistor R, and Chua's diode NR."}, {"ans": "a", "correctText": "A. It operates without any external time-varying driving signal", "exp": "Correct! An autonomous circuit has no external AC/time-dependent input; oscillations arise internally."}, {"ans": "a", "correctText": "A. Using operational amplifiers (op-amps) and linear resistors", "exp": "Correct! Two op-amps and six linear resistors (Kennedy's implementation) are commonly used to build Chua's diode."}], "post": [{"ans": "a", "correctText": "A. Piecewise-linear characteristic of Chua’s diode", "exp": "Correct! g(x) = m1*x + 0.5*(m0 - m1)*(|x + 1| - |x - 1|) models Chua’s diode nonlinearity."}, {"ans": "a", "correctText": "A. Double-scroll chaotic attractor", "exp": "Correct! At α = 15.6 and β = 28, trajectories spiral around two equilibrium regions forming the double-scroll attractor."}, {"ans": "a", "correctText": "A. One state variable against another (e.g., x versus y)", "exp": "Correct! A phase portrait displays trajectories in state space by plotting state variables (like x and y) against each other."}, {"ans": "a", "correctText": "A. Period-doubling bifurcation cascade", "exp": "Correct! Varying α causes equilibrium → limit cycle → period-1, period-2, period-4 → spiral Rössler-type → double-scroll chaos."}, {"ans": "a", "correctText": "A. α increases", "exp": "Correct! Since α = C₂ / C₁, decreasing the denominator C₁ increases the value of α."}, {"ans": "a", "correctText": "A. The trajectory converges to a stable equilibrium point or simple periodic orbit", "exp": "Correct! For small α, damping dominates and the trajectory settles into a steady fixed point or simple limit cycle."}, {"ans": "a", "correctText": "A. Inner and outer slopes of the piecewise-linear Chua’s diode curve", "exp": "Correct! m₀ is the slope in the inner region (|x| < 1) and m₁ is the slope in the outer regions (|x| > 1)."}, {"ans": "a", "correctText": "A. Broadband, continuous noise-like spectrum", "exp": "Correct! Because chaotic waveforms are aperiodic, their FFT frequency spectrum is continuous and broadband."}, {"ans": "a", "correctText": "A. They diverge exponentially over time, proving sensitive dependence on initial conditions", "exp": "Correct! Exponential divergence (positive Lyapunov exponent) is the hallmark signature of deterministic chaos."}, {"ans": "a", "correctText": "A. Secure chaos-based communication and signal masking", "exp": "Correct! Chaotic signals are broadband and unpredictable, making them ideal for secure communications and encryption."}]};

        function quiz(which) {
            const bank = QUIZ_BANK[which];
            const prefix = which === 'pre' ? 'p' : 'q';
            let score = 0, wrongCount = 0, unansweredCount = 0;

            bank.forEach((item, idx) => {
                const qName = prefix + (idx + 1);
                const box = document.getElementById('box-' + qName);
                const fb = document.getElementById('fb-' + qName);
                const labels = box.querySelectorAll('.quiz-opt');
                labels.forEach(lbl => lbl.classList.remove('opt-right', 'opt-wrong'));
                box.classList.remove('item-correct', 'item-wrong', 'item-unanswered');

                const selected = document.querySelector('input[name="' + qName + '"]:checked');
                const rightLabel = box.querySelector('.quiz-opt[data-opt="' + item.ans + '"]');

                if (!selected) {
                    unansweredCount++;
                    box.classList.add('item-unanswered');
                    if (rightLabel) rightLabel.classList.add('opt-right');
                    fb.className = 'quiz-feedback show fb-unanswered';
                    fb.innerHTML = '<b>⚠ Not Attempted</b> — Correct Answer: <b>' + item.correctText + '</b><br>' + item.exp;
                } else if (selected.value === item.ans) {
                    score++;
                    box.classList.add('item-correct');
                    if (rightLabel) rightLabel.classList.add('opt-right');
                    fb.className = 'quiz-feedback show fb-right';
                    fb.innerHTML = '<b>✔ Right!</b> ' + item.exp;
                } else {
                    wrongCount++;
                    box.classList.add('item-wrong');
                    const chosenLabel = box.querySelector('.quiz-opt[data-opt="' + selected.value + '"]');
                    if (chosenLabel) chosenLabel.classList.add('opt-wrong');
                    if (rightLabel) rightLabel.classList.add('opt-right');
                    fb.className = 'quiz-feedback show fb-wrong';
                    fb.innerHTML = '<b>✘ Wrong!</b> You chose <b>' + selected.value.toUpperCase() + '</b>. Correct Answer: <b>' + item.correctText + '</b><br>' + item.exp;
                }
            });

            const resEl = document.getElementById(which === 'pre' ? 'preResult' : 'postResult');
            resEl.innerHTML = 'Result: <b>' + score + ' / ' + bank.length + '</b> &nbsp;|&nbsp; ' +
                '<span style="color:#136330">✔ Right: ' + score + '</span> &nbsp;|&nbsp; ' +
                '<span style="color:#9e1c15">✘ Wrong: ' + wrongCount + '</span>' +
                (unansweredCount ? ' &nbsp;|&nbsp; <span style="color:#8a4b08">⚠ Unanswered: ' + unansweredCount + '</span>' : '');
        }

        function resetQuiz(which) {
            const bank = QUIZ_BANK[which];
            const prefix = which === 'pre' ? 'p' : 'q';
            bank.forEach((_, idx) => {
                const qName = prefix + (idx + 1);
                const box = document.getElementById('box-' + qName);
                const fb = document.getElementById('fb-' + qName);
                box.classList.remove('item-correct', 'item-wrong', 'item-unanswered');
                box.querySelectorAll('.quiz-opt').forEach(lbl => lbl.classList.remove('opt-right', 'opt-wrong'));
                box.querySelectorAll('input[type="radio"]').forEach(inp => inp.checked = false);
                fb.className = 'quiz-feedback';
                fb.innerHTML = '';
            });
            document.getElementById(which === 'pre' ? 'preResult' : 'postResult').textContent = 'Your score will appear here after submission.';
        }
        function addObs() { let body = document.getElementById('obs'), n = body.rows.length + 1, row = body.insertRow();[n, document.getElementById('alpha').value, document.getElementById('beta').value, 'Enter observed behavior in lab record'].forEach(v => row.insertCell().textContent = v); }
        function sendFeedback() { let v = document.getElementById('feedbackText').value.trim(); document.getElementById('feedbackResult').textContent = v ? 'Thank you for your feedback! (Demo only; not sent to a server.)' : 'Please enter feedback first.'; }
        drawPlot();
