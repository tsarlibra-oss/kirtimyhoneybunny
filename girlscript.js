
function loadPhoto(input, blockId) {
    const file = input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = e => {
        const block = document.getElementById(blockId);
        block.innerHTML = '<img src="' + e.target.result + '" alt="your photo">';
    };
    reader.readAsDataURL(file);
}

const hearts = ['♥', '♡', '❤', '💕', '💖'];
const hc = document.getElementById('heartsContainer');
for (let i = 0; i < 10; i++) {
    const h = document.createElement('div');
    h.className = 'heart-float';
    h.textContent = hearts[i % hearts.length];
    h.style.left = (Math.random() * 90 + 5) + '%';
    h.style.animationDelay = (Math.random() * 4) + 's';
    h.style.animationDuration = (3 + Math.random() * 3) + 's';
    h.style.color = ['#ff6090', '#ffcc44', '#ff4488', '#ff90b8'][Math.floor(Math.random() * 4)];
    hc.appendChild(h);
}

let rolled = false;

function rollBall() {
    if (rolled) { resetGame(); return; }
    rolled = true;
    document.getElementById('rollBtn').disabled = true;

    const arm = document.getElementById('throwArmEl');
    const body = document.getElementById('girlBody');
    const ballInHand = document.getElementById('ballInHand');

    // Phase 1: windup — arm swings back
    arm.style.transition = 'transform 0.45s ease-in';
    arm.style.transformOrigin = '40px 22px';
    arm.style.transform = 'rotate(-65deg)';

    body.style.transition = 'transform 0.45s ease-in';
    body.style.transformOrigin = '24px 40px';
    body.style.transform = 'rotate(-7deg)';

    setTimeout(() => {
        // Phase 2: throw — arm swings forward fast
        arm.style.transition = 'transform 0.28s ease-out';
        arm.style.transform = 'rotate(55deg)';

        body.style.transition = 'transform 0.28s ease-out';
        body.style.transform = 'rotate(5deg)';

        setTimeout(() => {
            // Release ball — hide ball in hand, show flying ball
            ballInHand.setAttribute('opacity', '0');

            const ball = document.getElementById('bowlingBall');
            const lane = document.getElementById('laneMid');
            const laneW = lane.offsetWidth;

            ball.style.display = 'block';
            ball.style.left = '0px';
            ball.style.top = '43px';

            // Settle arm to follow-through position
            arm.style.transition = 'transform 0.3s ease';
            arm.style.transform = 'rotate(25deg)';
            body.style.transition = 'transform 0.4s ease';
            body.style.transform = 'rotate(0deg)';

            // Slow ball: 60 frames at ~20ms each
            let x = 0;
            const target = laneW - 10;
            const totalFrames = 60;
            const step = target / totalFrames;
            let frame = 0;

            const anim = setInterval(() => {
                x += step;
                ball.style.left = x + 'px';
                // tiny vertical wobble for that retro rolling feel
                ball.style.top = (43 + Math.sin(frame * 0.5) * 1.5) + 'px';
                frame++;
                if (x >= target) {
                    clearInterval(anim);
                    ball.style.display = 'none';
                    knockPins();
                }
            }, 20);

        }, 260); // after throw swing
    }, 460); // after windup
}

function knockPins() {
    const pins = document.querySelectorAll('.pin');
    let i = 0;
    const knock = setInterval(() => {
        if (i < pins.length) {
            pins[i].classList.add('knocked');
            document.getElementById('pinCount').textContent = pins.length - i - 1;
            i++;
        } else {
            clearInterval(knock);
            document.getElementById('pinCount').textContent = '0';
            showWin();
        }
    }, 90);
}

function showWin() {
    const msg = document.getElementById('gameMsg');
    msg.style.display = 'block';
    document.getElementById('rollBtn').textContent = 'PLAY AGAIN ↺';
    document.getElementById('rollBtn').disabled = false;
}

function resetGame() {
    rolled = false;
    document.querySelectorAll('.pin').forEach(p => p.classList.remove('knocked'));
    document.getElementById('pinCount').textContent = '6';
    document.getElementById('gameMsg').style.display = 'none';
    document.getElementById('rollBtn').textContent = 'ROLL ▶';

    const arm = document.getElementById('throwArmEl');
    const body = document.getElementById('girlBody');
    const ballInHand = document.getElementById('ballInHand');

    arm.style.transition = 'transform 0.3s ease';
    arm.style.transform = 'rotate(0deg)';
    body.style.transition = 'transform 0.3s ease';
    body.style.transform = 'rotate(0deg)';
    ballInHand.setAttribute('opacity', '1');

    const ball = document.getElementById('bowlingBall');
    ball.style.display = 'none';
    ball.style.left = '0px';
}

let maybeClicks = 0;
const maybeMsgs = ["Are you sure? 🥺", "Come on... just say yes! 💕", "It'll be SO fun, I promise!", "Okay fine I'll behave 😇", "...pleaaase? 🙏"];

function moveMaybe(btn) {
    maybeClicks++;
    if (maybeClicks < maybeMsgs.length) {
        document.getElementById('rsvpMsg').textContent = maybeMsgs[maybeClicks - 1];
        const x = (Math.random() - 0.5) * 300;
        const y = (Math.random() - 0.5) * 100;
        btn.style.transform = 'translate(' + x + 'px,' + y + 'px)';
        btn.style.transition = 'transform 0.3s';
    } else {
        btn.style.display = 'none';
        document.getElementById('rsvpMsg').textContent = "I'll ring your door bell at 11!😤";
    }
}

function sayYes() {
    document.getElementById('rsvpMsg').innerHTML = '🎉 Yayy!! See you tomorrow!! 😘💖';
    document.getElementById('rsvpMsg').style.fontSize = '1.2rem';
    document.getElementById('maybeBtn').style.display = 'none';
}