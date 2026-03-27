const https = require('https');

const urls = [
  'https://images.unsplash.com/photo-1519741497674-611481863552?w=1600',
  'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800',
  'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800',
  'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800',
  'https://images.unsplash.com/photo-1555244162-803834f70033?w=800',
  'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=800',
  'https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=800',
  'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1600',
  'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800',
  'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800',
  'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=800',
  'https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=1600',
  'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?w=800',
  'https://images.unsplash.com/photo-1490750967868-88df5691cc9d?w=800'
];

async function checkUrl(url) {
  return new Promise((resolve) => {
    https.get(url, (res) => {
      resolve({ url, status: res.statusCode });
    }).on('error', (e) => resolve({ url, status: e.message }));
  });
}

async function main() {
  for (const url of urls) {
    const res = await checkUrl(url);
    if (res.status !== 200 && res.status !== 302) {
      console.log('FAILED:', res.status, url);
    } else {
      console.log('OK:', res.status, url);
    }
  }
}

main();
