const fs = require('fs');
const path = require('path');

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomFloat(min, max, decimals = 2) {
  const val = Math.random() * (max - min) + min;
  return parseFloat(val.toFixed(decimals));
}

function pad(num, size) {
  let s = String(num);
  while (s.length < size) s = '0' + s;
  return s;
}

function formatDate(d) {
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

function randomDate(start, end) {
  const diff = end.getTime() - start.getTime();
  const offset = Math.floor(Math.random() * diff);
  return new Date(start.getTime() + offset);
}

const manufacturers = [
  'Acme Corp', 'Globex', 'Umbrella Co', 'Initech', 'Soylent',
  'Stark Industries', 'Wayne Enterprises', 'Wonka', 'Hooli', 'Vehement',
  'Aperture Labs', 'Cyberdyne'
];

const adjectives = ['Ultra', 'Super', 'Mega', 'Eco', 'Pro', 'Smart', 'Nano', 'Hyper', 'Quick', 'Prime'];
const nouns = ['Widget', 'Gadget', 'Device', 'Tool', 'Accessory', 'Module', 'Unit', 'Kit', 'Gear', 'Component'];

const items = [];
const total = 1000;
const startBuy = new Date('2018-01-01');
const now = new Date();

for (let i = 1; i <= total; i++) {
  const id = i;
  const name = `${adjectives[randomInt(0, adjectives.length - 1)]} ${nouns[randomInt(0, nouns.length - 1)]} ${pad(i, 4)}`;
  const quantity = randomInt(0, 500);
  const price = randomFloat(1, 999.99, 2);
  const buyDateObj = randomDate(startBuy, now);
  const buyDate = formatDate(buyDateObj);

  // 30% chance item hasn't been sold yet
  let sellDate = null;
  if (Math.random() > 0.3) {
    // sold: pick a date after buy date up to 3 years later
    const sellStart = new Date(buyDateObj.getTime() + 24 * 60 * 60 * 1000); // +1 day
    const sellEnd = new Date(buyDateObj.getTime() + 3 * 365 * 24 * 60 * 60 * 1000);
    // cap sellEnd to now + 365 days so we don't go too far into the future
    const maxSell = new Date(now.getTime() + 365 * 24 * 60 * 60 * 1000);
    if (sellEnd > maxSell) sellEnd.setTime(maxSell.getTime());
    if (sellStart < sellEnd) {
      const sDate = randomDate(sellStart, sellEnd);
      sellDate = formatDate(sDate);
    } else {
      // fallback: same as buyDate
      sellDate = buyDate;
    }
  }

  const manufacturer = manufacturers[randomInt(0, manufacturers.length - 1)];

  items.push({
    id,
    name,
    quantity,
    price,
    buy_date: buyDate,
    sell_date: sellDate,
    manufacturer
  });
}

const dbPath = path.resolve(__dirname, '..', 'db.json');
let db = {};
if (fs.existsSync(dbPath)) {
  try {
    const raw = fs.readFileSync(dbPath, 'utf8');
    db = JSON.parse(raw);
  } catch (e) {
    console.error('Warning: existing db.json could not be parsed, overwriting.');
    db = {};
  }
}

db.inventory = items;

fs.writeFileSync(dbPath, JSON.stringify(db, null, 2), 'utf8');
console.log(`Wrote ${items.length} inventory items to ${dbPath}`);
