import express from 'express';


const router =  express.Router();

import {registerControllers} from '../controllers/index.js';

router.post('/register' , registerControllers.register);


export default router;