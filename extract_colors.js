const https = require('https');

https.get('https://nhost.io', (res) => {
  let data = '';
  res.on('data', (chunk) => { data += chunk; });
  res.on('end', () => {
    const hexCodes = data.match(/#[0-9a-fA-F]{6}/g);
    if (hexCodes) {
      const counts = {};
      hexCodes.forEach(code => {
        counts[code] = (counts[code] || 0) + 1;
      });
      const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
      console.log(JSON.stringify(sorted.slice(0, 20), null, 2));
    } else {
      console.log('No hex codes found');
    }
  });
}).on('error', (err) => {
  console.error('Error: ' + err.message);
});
