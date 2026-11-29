// Keep demo content separate so real programme entries can replace it later.
const recommendations = [
  { keywords: ['method', 'research', 'study'], title: 'Rethinking research methods', description: 'This example explores how researchers choose and question their methods. It’ll give you new approaches to try, just as you wished.', challenge: 'Tell the most renowned researcher in the room that you don’t agree with their methods.' },
  { keywords: ['access', 'disability', 'inclusive', 'blind'], title: 'Designing for different ways of being', description: 'Explore how accessibility shapes the way we build and study technology. Bring your curiosity and a question about whose experiences are missing.', challenge: 'Ask someone which accessibility assumption they changed their mind about.' },
  { keywords: ['collaborat', 'friend', 'meet', 'people'], title: 'A conversation worth starting', description: 'Your next research idea might begin with someone you haven’t met. Try a session outside your usual interests and introduce yourself.', challenge: 'Find someone from a different field and ask what question keeps them curious.' },
  { keywords: ['ai', 'artificial', 'machine'], title: 'Questioning our AI futures', description: 'Explore the choices people make when designing and using AI. Your wish invites you to ask what these systems should help us do.', challenge: 'Ask someone what they would deliberately leave out of an AI system.' }
];
const screens = ['wish-screen', 'pop-screen', 'result-screen'];
const wishInput = document.querySelector('#wish');
let currentRecommendation = recommendations[0];
let currentWish = '';
let transitionTimer;

// Switch screens without leaving hidden controls in keyboard navigation.
function showScreen(id) {
  screens.forEach(screen => { document.getElementById(screen).hidden = screen !== id; });
  window.scrollTo(0, 0);
}

// Create lightweight decorative stars with staggered twinkle timings.
function addStars(container, count, isPop = false) {
  const symbols = isPop ? ['✦', '·', '♥', '✧'] : ['✦', '♥', '✦', '✧'];
  for (let i = 0; i < count; i++) {
    const star = document.createElement('span');
    star.className = 'star';
    star.textContent = symbols[i % symbols.length];
    const x = isPop ? (i * 37 + 10) % 96 : (i % 2 ? 78 + (i * 7) % 20 : (i * 9) % 25);
    star.style.cssText = 'left:' + x + '%;top:' + (isPop ? (i * 19 + 3) % 97 : 18 + (i * 13) % 60) + '%;font-size:' + (i % 3 === 0 ? 24 : 13) + 'px;animation-delay:-' + (i * .37) + 's';
    container.append(star);
  }
}

// Match demo entries locally. Wishes are never sent to a server or saved.
function matchWish(wish) {
  const text = wish.toLowerCase();
  return recommendations.find(item => item !== recommendations[0] && item.keywords.some(word => text.includes(word))) || recommendations[0];
}

document.querySelector('#wish-form').addEventListener('submit', event => {
  event.preventDefault();
  currentWish = wishInput.value.trim();
  if (!currentWish) {
    wishInput.setCustomValidity('Tell us what you’re curious about.');
    wishInput.reportValidity();
    return;
  }
  wishInput.blur();
  currentRecommendation = matchWish(currentWish);
  document.querySelector('#session-title').textContent = currentRecommendation.title;
  document.querySelector('#session-description').textContent = currentRecommendation.description;
  document.querySelector('#challenge-text').textContent = currentRecommendation.challenge;
  document.querySelector('#share-status').textContent = '';
  showScreen('pop-screen');
  clearTimeout(transitionTimer);
  transitionTimer = setTimeout(() => {
    showScreen('result-screen');
    document.querySelector('#result-heading').focus({ preventScroll: true });
  }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 250 : 1600);
});
wishInput.addEventListener('input', () => wishInput.setCustomValidity(''));
document.querySelector('#again').addEventListener('click', () => {
  showScreen('wish-screen');
  wishInput.value = '';
  wishInput.focus({ preventScroll: true });
});

// Prefer native sharing, then clipboard, then a downloadable text fortune.
document.querySelector('#share').addEventListener('click', async () => {
  const text = 'My wish: ' + currentWish + '\n\nWish granted: ' + currentRecommendation.title + '\n' + currentRecommendation.description + '\n\nA little challenge: ' + currentRecommendation.challenge + '\n\nOne Wish at CHI · Demo recommendation';
  const status = document.querySelector('#share-status');
  try {
    if (navigator.share) {
      await navigator.share({ title: 'My CHI fortune', text });
      status.textContent = 'Fortune shared.';
    } else if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      status.textContent = 'Fortune copied. Paste it into a message to share.';
    } else {
      const url = URL.createObjectURL(new Blob([text], { type: 'text/plain' }));
      const link = document.createElement('a');
      link.href = url;
      link.download = 'my-chi-fortune.txt';
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      status.textContent = 'Fortune downloaded.';
    }
  } catch (error) {
    status.textContent = error.name === 'AbortError' ? 'Sharing cancelled.' : 'Sharing unavailable. Please try again.';
  }
});
addStars(document.querySelector('.stars'), 14);
addStars(document.querySelector('.pop-stars'), 25, true);
// Add twinkling stars around the tarot card.
function addResultSparkles() {
  const artwork = document.querySelector('.fortune-art');

  if (!artwork || artwork.querySelector('.result-sparkles')) {
    return;
  }

  const container = document.createElement('div');
  container.className = 'result-sparkles';
  container.setAttribute('aria-hidden', 'true');

  const stars = [
    { x: 8, y: 15, size: 16 },
    { x: 28, y: 8, size: 11 },
    { x: 72, y: 12, size: 14 },
    { x: 91, y: 38, size: 18 },
    { x: 16, y: 49, size: 13 },
    { x: 77, y: 57, size: 12 },
    { x: 33, y: 87, size: 15 },
    { x: 68, y: 91, size: 17 }
  ];

  stars.forEach((position, index) => {
    const star = document.createElement('span');
    star.className = 'result-sparkle';
    star.textContent = index % 2 === 0 ? '✦' : '✧';
    star.style.left = position.x + '%';
    star.style.top = position.y + '%';
    star.style.fontSize = position.size + 'px';
    star.style.animationDelay = '-' + index * 0.4 + 's';

    if (index % 3 === 0) {
      star.style.color = '#ff6900';
    }

    container.append(star);
  });

  artwork.append(container);
}

addResultSparkles();