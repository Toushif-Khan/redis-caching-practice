# Redis Caching Practice

A hands-on Node.js project built to understand and implement Redis caching using Redis Cloud.

## Tech Stack
- Node.js
- Express.js
- Redis
- Axios
- ES Modules

## What I Implemented
- Connected a Node.js application to Redis Cloud using `node-redis`.
- Built an Express API that fetches product data from DummyJSON.
- Implemented the Cache-Aside pattern.
- Used Redis `GET` and `SET` commands to retrieve and store cached responses.
- Used `JSON.stringify()` and `JSON.parse()` to handle JSON data.
- Implemented cache expiration using Redis TTL.

## How Caching Works
1. The application checks Redis for cached product data.
2. If data exists (Cache HIT), it returns the cached response.
3. If data doesn't exist (Cache MISS), it fetches data from the external API.
4. The response is stored in Redis with a 5-second expiration time.
5. Subsequent requests can retrieve the cached response until it expires.

## Run Locally

1. Clone the repository.
2. Install dependencies using `npm install`.
3. Configure your Redis Cloud credentials in `.env`.
4. Start the server using `node Server.js`.

## Learning Progress
This repository will be updated as I explore more Redis concepts, including additional data structures, caching strategies, and rate limiting.