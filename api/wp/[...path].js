import crypto from 'crypto';

function solveInfinityFreeChallenge(html) {
  const matches = [...html.matchAll(/toNumbers\("([0-9a-f]+)"\)/gi)];
  if (matches.length < 3) return null;

  const key = Buffer.from(matches[0][1], 'hex');
  const iv = Buffer.from(matches[1][1], 'hex');
  const cipherText = Buffer.from(matches[2][1], 'hex');

  const decipher = crypto.createDecipheriv('aes-128-cbc', key, iv);
  decipher.setAutoPadding(false);
  const decrypted = Buffer.concat([decipher.update(cipherText), decipher.final()]);
  return decrypted.toString('hex');
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { path = [], ...queryParams } = req.query;
  const endpointPath = Array.isArray(path) ? path.join('/') : path;
  const params = new URLSearchParams(queryParams);
  const baseTargetUrl = `https://techreact.kesug.com/wp-json/${endpointPath}${params.toString() ? `?${params.toString()}` : ''}`;

  const headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
    'Accept': 'application/json, text/plain, */*',
  };

  try {
    let wpRes = await fetch(baseTargetUrl, {
      method: req.method,
      headers,
      body: req.method !== 'GET' && req.method !== 'HEAD' ? JSON.stringify(req.body) : undefined,
    });

    let bodyText = await wpRes.text();

    if (bodyText.includes('aes.js') && bodyText.includes('toNumbers')) {
      const testCookie = solveInfinityFreeChallenge(bodyText);
      if (testCookie) {
        params.set('i', '1');
        const retryUrl = `https://techreact.kesug.com/wp-json/${endpointPath}?${params.toString()}`;

        wpRes = await fetch(retryUrl, {
          method: req.method,
          headers: {
            ...headers,
            'Cookie': `__test=${testCookie}`,
            ...(req.method !== 'GET' ? { 'Content-Type': 'application/json' } : {}),
          },
          body: req.method !== 'GET' && req.method !== 'HEAD' ? JSON.stringify(req.body) : undefined,
        });
        bodyText = await wpRes.text();
      }
    }

    // Agar abhi bhi HTML aa raha hai toh debug error bhejein
    if (bodyText.trim().startsWith('<')) {
      return res.status(502).json({
        error: 'InfinityFree blocked server request with HTML',
        preview: bodyText.substring(0, 300),
      });
    }

    res.setHeader('Content-Type', 'application/json');
    return res.status(wpRes.status).send(bodyText);
  } catch (err) {
    return res.status(500).json({ error: 'Proxy fetch failed', details: err.message });
  }
}