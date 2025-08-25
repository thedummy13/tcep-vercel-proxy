// api/proxy.js

// Use dynamic import for ES Modules in Node.js
// Vercel's Serverless Functions support this
import fetch from 'node-fetch';

export default async function handler(request, response) {
  // Set CORS headers for all requests, regardless of method.
  // You can replace '*' with 'https://lasithbhagya.github.io/TCEPFrontend/' for a more secure setup.
  response.setHeader('Access-Control-Allow-Origin', '*'); 
  response.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  response.setHeader('Access-Control-Allow-Headers', 'Content-Type, Magic-Word');

  // Handle the preflight request (OPTIONS method)
  // The browser sends this before the actual POST request
  if (request.method === 'OPTIONS') {
    response.status(200).end();
    return;
  }

  // Ensure the request method is POST.
  if (request.method !== 'POST') {
    response.status(405).json({ error: 'Method Not Allowed' });
    return;
  }

  // Define the target API URL
  const targetUrl = 'https://thedummy.app.n8n.cloud/webhook/0c2588ad-0a69-4a5a-8a55-571fe5789ba7';

  try {
    // Forward the request to the target API
    const apiResponse = await fetch(targetUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Magic-Word': 'Abracadabra' // Forward the custom header
      },
      body: JSON.stringify(request.body) // Forward the body received from the client
    });

    // Get the data from the API response
    const data = await apiResponse.json();

    // Send the data back to the original client
    response.status(apiResponse.status).json(data);

  } catch (error) {
    console.error('Proxy Error:', error);
    response.status(500).json({ error: 'Failed to fetch from the target API.' });
  }
}