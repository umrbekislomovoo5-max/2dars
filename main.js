
import { createServer } from 'node:http';
import { config } from 'dotenv';
config();

import { getData, addData } from './file.js';

const PORT = Number(process.env.PORT);
const contentType = { "content-type": 'application/json' };

const server = createServer(async (req, res) => {
    if (req.method === 'GET' && req.url === '/buyum') {
        const buyum = await getData();
        res.writeHead(200, contentType);
        return res.end(JSON.stringify(buyum));
    }

    if (req.method === 'GET' && req.url.startsWith('/buyum/')) {
        const id = Number(req.url.split('/')[2]);
        const buyum = await getData();
        const narsa = buyum.find(el => el.id === id);
        if (!narsa) {
            res.writeHead(404, contentType);
            return res.end(JSON.stringify({
                message: 'buyum not found'
            }));
        }
        res.writeHead(200, contentType);
        return res.end(JSON.stringify(narsa));
    }

    if (req.method === 'POST' && req.url === '/buyum/') {
        let body = '';
        const buyum = await getData();

        req.on('data', (chunk) => {
            body += chunk;
        });

        req.on('end', async () => {
            const id = buyum.length ? buyum.at(-1)?.id + 1 : 1;
            const newUser = { id, ...JSON.parse(body) };
            users.push(newUser);
            await addData(users);
            res.writeHead(201, contentType);
            return res.end(JSON.stringify(newUser));
        });
    }

    if (req.method === 'PUT' && req.url.startsWith('/buyum/')) {
        const id = Number(req.url.split('/')[2]);
        const buyum = await getData();
        const index = buyum.findIndex(el => el.id === id);
        if (index === -1) {
            res.writeHead(404, contentType);
            return res.end(JSON.stringify({
                message: 'buyum  not found'
            }));
        }
        let body = '';

        req.on('data', (chunk) => {
            body += chunk;
        });

        req.on('end', async () => {
            buyum[index] = { id, ...JSON.parse(body) };
            await addData(buyum);
            res.writeHead(200, contentType);
            return res.end(JSON.stringify(buyum[index]));
        });
    }

    if (req.method === 'DELETE' && req.url.startsWith('/buyum/')) {
        const id = Number(req.url.split('/')[2]);
        const buyum = await getData();
        const index = buyum.findIndex(el => el.id === id);
        if (index === -1) {
            res.writeHead(404, contentType);
            return res.end(JSON.stringify({
                message: 'buyum not found'
            }));
        }
        users.splice(index, 1);
        await addData(buyum);
        res.writeHead(200, contentType);
        return res.end(JSON.stringify({}));
    }
});

server.listen(PORT, () => console.log('Server running on port', PORT));
