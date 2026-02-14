const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const overlay = document.getElementById('overlay');
const letter = document.getElementById('letter');
const replayBtn = document.getElementById('replay');

// Move No button randomly
function moveNo(){
  noBtn.style.left = Math.random()*250 + 'px';
  noBtn.style.top = Math.random()*100 + 'px';
}

setInterval(moveNo,300);

// YES clicked
yesBtn.onclick = () => {
  overlay.classList.add('show');

  const text = `Lawrence darling,

I didn’t wait for the question —
I followed the feeling.

This is me choosing you,
with a full heart and a soft smile.

Happy Valentine’s Day 💖`;

  let i = 0;
  letter.textContent = '';

  const typer = setInterval(()=>{
    letter.textContent += text[i] || '';
    i++;
    if(i > text.length) clearInterval(typer);
  },45);
};

// Replay
replayBtn.onclick = () => location.reload();
