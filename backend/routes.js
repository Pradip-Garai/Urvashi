import express from 'express';
import main from './chat.js';

const Router = express.Router();

Router.post("/chat",main);


export default Router;