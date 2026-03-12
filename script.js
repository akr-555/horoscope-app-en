const SIGNS = [
  { name: 'Aries',       emoji: '🐏', dates: 'Mar 21 – Apr 19' },
  { name: 'Taurus',      emoji: '🐂', dates: 'Apr 20 – May 20' },
  { name: 'Gemini',      emoji: '👯', dates: 'May 21 – Jun 20' },
  { name: 'Cancer',      emoji: '🦀', dates: 'Jun 21 – Jul 22' },
  { name: 'Leo',         emoji: '🦁', dates: 'Jul 23 – Aug 22' },
  { name: 'Virgo',       emoji: '🌸', dates: 'Aug 23 – Sep 22' },
  { name: 'Libra',       emoji: '⚖️', dates: 'Sep 23 – Oct 22' },
  { name: 'Scorpio',     emoji: '🦂', dates: 'Oct 23 – Nov 21' },
  { name: 'Sagittarius', emoji: '🏹', dates: 'Nov 22 – Dec 21' },
  { name: 'Capricorn',   emoji: '🐐', dates: 'Dec 22 – Jan 19' },
  { name: 'Aquarius',    emoji: '🫧', dates: 'Jan 20 – Feb 18' },
  { name: 'Pisces',      emoji: '🐠', dates: 'Feb 19 – Mar 20' },
];

const MESSAGES = {
  overall: [
    'A sparkling energy surrounds you today! Take the initiative and good things will follow. ✨',
    'A peaceful and flowing day. Honor your own pace and enjoy the calm. 💖',
    'Unexpected events may turn into wonderful opportunities. Stay flexible and open! 🌟',
    'Being true to your feelings will open new doors. Trust yourself today.',
    'Pause, look around, and appreciate what matters most. Something precious is nearby. 🌷',
    'The seeds you have planted are beginning to bloom. Move forward with confidence! 🌸',
    'Connections with others bring good fortune today. Reach out and make someone smile. 💫',
    'Listen to your inner voice. A quiet moment of reflection will recharge your spirit. 🌙',
  ],
  love: [
    'Your heart is open and ready to give and receive love. Honest words work wonders today. 💕',
    'A heartfelt conversation will deepen your bond. Choose your words with care. ✨',
    'Exciting feelings are in the air! Notice the small, sweet moments around you. 🎀',
    'If you want to take things further, now is the perfect moment. Be brave! 💖',
    'Solo time helps you discover what you truly desire in a partner. 🌸',
    'Your smile is your superpower today — it draws wonderful people toward you! 🌟',
    'Small acts of kindness build the strongest trust. Show someone you care. 💕',
    'Cherish the ordinary moments with someone special — they become your best memories. 🌷',
  ],
  work: [
    'Your creativity is flowing freely! Share your ideas boldly today. ✨',
    'Attention to detail is your superpower today — precision brings recognition. 🌟',
    'Collaboration makes everything shine brighter. Work alongside others for best results. 💪',
    'Plans may shift, but that\'s okay! Your adaptability is your greatest asset today.',
    'Your focus is razor sharp. Tackle that tough task — now is your moment! 💫',
    'A great day to learn something new. Embrace the challenge and level up! 🎀',
    'Clear communication prevents misunderstandings. One quick check-in makes all the difference. 💕',
    'Your hard work is about to get the recognition it deserves. Keep shining! 🌸',
  ],
  money: [
    'Mindful spending today creates breathing room tomorrow. Make a plan! 💰',
    'Watch out for impulse purchases. Take a breath before you buy. 🌷',
    'Small savings really do add up. Consider reviewing a regular expense. ✨',
    'A pleasant financial surprise may be heading your way. Stay grateful! 💫',
    'Saving over spending is the winning move today. Stability brings peace of mind. 🍀',
    'A great time to review your finances and tidy up your budget. 💖',
    'Spending on others — gifts, meals, kind gestures — comes back around. 🌟',
    'Hints for boosting your income are closer than you think. Keep your eyes open! ✨',
  ],
};

const LUCKY_COLORS = [
  'Rose Pink 🌸', 'Lavender 💜', 'Sky Blue 💙', 'Mint Green 🌿',
  'Coral Pink 🌺', 'Gold ✨', 'Pearl White 🤍', 'Baby Pink 🎀',
  'Moonlight Silver 🌙', 'Champagne 💫', 'Lilac 💐', 'Powder Blue 🦋',
];

const LUCKY_NUMBERS = [3, 5, 7, 8, 11, 12, 15, 21, 24, 33, 9, 6];

// Seeded pseudo-random (fixed per sign per day)
function seededRand(seed) {
  let s = seed;
  return function () {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
}

function getDailySeed(signIndex) {
  const d = new Date();
  return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate() + signIndex * 997;
}

function pickRandom(arr, rand) {
  return arr[Math.floor(rand() * arr.length)];
}

function starsHTML(count) {
  return '⭐'.repeat(count) + '🌑'.repeat(5 - count);
}

function getStarCount(rand) {
  const r = rand();
  if (r < 0.08) return 2;
  if (r < 0.25) return 3;
  if (r < 0.65) return 4;
  return 5;
}

function formatDate(d) {
  const months = ['January','February','March','April','May','June',
                  'July','August','September','October','November','December'];
  const days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  return `${days[d.getDay()]}, ${months[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
}

// Date display
document.getElementById('today-date').textContent = formatDate(new Date());

// Build sign buttons
const grid = document.getElementById('sign-grid');
SIGNS.forEach((sign, i) => {
  const btn = document.createElement('button');
  btn.className = 'sign-btn';
  btn.dataset.index = i;
  btn.innerHTML = `<span class="btn-emoji">${sign.emoji}</span><span class="btn-name">${sign.name}</span>`;
  btn.addEventListener('click', () => {
    document.querySelectorAll('.sign-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    showResult(i);
  });
  grid.appendChild(btn);
});

function showResult(index) {
  const sign = SIGNS[index];
  const rand = seededRand(getDailySeed(index));

  document.getElementById('result-emoji').textContent = sign.emoji;
  document.getElementById('result-sign-name').textContent = `${sign.name} — ${sign.dates}`;

  const categories = [
    { stars: 'stars-overall', text: 'text-overall', key: 'overall' },
    { stars: 'stars-love',    text: 'text-love',    key: 'love' },
    { stars: 'stars-work',    text: 'text-work',    key: 'work' },
    { stars: 'stars-money',   text: 'text-money',   key: 'money' },
  ];

  categories.forEach(({ stars, text, key }) => {
    document.getElementById(stars).textContent = starsHTML(getStarCount(rand));
    document.getElementById(text).textContent = pickRandom(MESSAGES[key], rand);
  });

  document.getElementById('lucky-color').textContent = pickRandom(LUCKY_COLORS, rand);
  document.getElementById('lucky-number').textContent = pickRandom(LUCKY_NUMBERS, rand);

  const result = document.getElementById('result');
  result.hidden = false;
  result.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
