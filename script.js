document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('container');
    let clickCount = 0;

    // Step 1: Blank screen (initial state)

    // Step 2: Typewriter text after 2 seconds
    setTimeout(() => {
        const typewriter = document.createElement('div');
        typewriter.id = 'typewriter';
        container.appendChild(typewriter);

        const texts = [
            "hi, i'm mufid",
            "i am the person who create this website",
            "i am creating this web just for fun"
        ];

        let textIndex = 0;
        let charIndex = 0;

        function typeWriter() {
            if (charIndex < texts[textIndex].length) {
                typewriter.textContent += texts[textIndex].charAt(charIndex);
                charIndex++;
                setTimeout(typeWriter, 100); // Typing speed
            } else {
                charIndex = 0;
                textIndex++;
                if (textIndex < texts.length) {
                    typewriter.textContent += '\n'; // New line
                    setTimeout(typeWriter, 500); // Pause between lines
                } else {
                    // After all text, blank screen and proceed to ball
                    setTimeout(() => {
                        container.innerHTML = ''; // Clear screen
                        dropBall();
                    }, 2000);
                }
            }
        }
        typeWriter();
    }, 2000);

    // Step 3: Drop ball
    function dropBall() {
        const ball = document.createElement('div');
        ball.id = 'ball';
        container.appendChild(ball);

        // Step 4: Make ball clickable (3 times)
        ball.addEventListener('click', () => {
            clickCount++;
            ball.style.transform = 'translateX(-50%) scale(1.2)'; // Feedback
            setTimeout(() => ball.style.transform = 'translateX(-50%) scale(1)', 200);

            if (clickCount === 3) {
                // Step 5: Explode ball and show fireworks
                ball.classList.add('explode');
                setTimeout(() => ball.remove(), 1000); // Remove ball after animation

                // Fireworks effect: Create multiple particles
                for (let i = 0; i < 20; i++) {
                    const firework = document.createElement('div');
                    firework.className = 'firework';
                    firework.style.left = `${Math.random() * 100}%`;
                    firework.style.top = `${Math.random() * 100}%`;
                    firework.style.animationDelay = `${Math.random() * 0.5}s`;
                    container.appendChild(firework);
                    setTimeout(() => firework.remove(), 2000);
                }

                // After explosion, show box and hole
                setTimeout(() => {
                    container.innerHTML = ''; // Clear screen
                    showBoxAndHole();
                }, 3000);
            }
        });
    }

    // Step 6: Show box and hole for drag-and-drop
    function showBoxAndHole() {
        const box = document.createElement('div');
        box.id = 'box';
        box.textContent = 'Drag Me!';
        box.draggable = true;
        container.appendChild(box);

        const hole = document.createElement('div');
        hole.id = 'hole';
        container.appendChild(hole);

        // Drag and drop logic
        box.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('text/plain', 'box');
        });

        hole.addEventListener('dragover', (e) => {
            e.preventDefault(); // Allow drop
        });

        hole.addEventListener('drop', (e) => {
            e.preventDefault();
            const data = e.dataTransfer.getData('text/plain');
            if (data === 'box') {
                box.remove(); // Remove box
                // Step 7: Grow tree with thank you
                const tree = document.createElement('div');
                tree.id = 'tree';
                container.appendChild(tree);

                const leaves = document.createElement('div');
                leaves.id = 'leaves';
                leaves.textContent = 'Thank You!';
                tree.appendChild(leaves);
            }
        });
    }
});