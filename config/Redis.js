import { createClient } from 'redis';
import 'dotenv/config';

export const client = createClient({
    username: process.env.redis_username,
    password: process.env.redis_password,
    socket: {
        host: process.env.redis_host,
        port: Number(process.env.redis_port)
    }
});



client.on('error', err => console.log('Redis Client Error', err));

await client.connect();

// await client.del('products');

// await client.set('foo', 'bar');
// const result = await client.get('foo');
// console.log(result)  

