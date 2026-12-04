import express, { Router } from "express"
import path from 'path';

const router = Router();

export default function() {
    router.use('/static', express.static(path.join(process.cwd(), '/interface/memory')));
    router.get('/', (_, res) => res.sendFile(path.join(process.cwd(), '/interface/memory/index.html')));

    return router;
}