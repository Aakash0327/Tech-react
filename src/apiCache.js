const API_BASE = `${import.meta.env.VITE_API_URL}/myapi/v1`;

const dataCache = {};
const pendingRequests = {};

export function getCachedData(endpoint) {
  return dataCache[endpoint] || null;
}

export function fetchCachedData(endpoint) {
  if (dataCache[endpoint]) {
    return Promise.resolve(dataCache[endpoint]);
  }

  if (pendingRequests[endpoint]) {
    return pendingRequests[endpoint];
  }

  const request = fetch(`${API_BASE}${endpoint}`)
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
      return res.json();
    })
    .then((result) => {
      dataCache[endpoint] = result;
      delete pendingRequests[endpoint];
      return result;
    })
    .catch((err) => {
      delete pendingRequests[endpoint];
      throw err;
    });

  pendingRequests[endpoint] = request;
  return request;
}

export function prefetchEndpoints(endpoints = []) {
  endpoints.forEach((endpoint) => {
    if (!dataCache[endpoint] && !pendingRequests[endpoint]) {
      fetchCachedData(endpoint).catch(() => {});
    }
  });
}
