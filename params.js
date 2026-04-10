const url = new URL('https://app.buffer.so/hubs/dynamic-route?token=True');

const params = new URLSearchParams(url.search);
params.append('active', 'True');
params.set('token', 'false');

const newUrl = new URL(
  `https://new-url.com${url.pathname}?${params.toString()}`,
);

history.forward();
