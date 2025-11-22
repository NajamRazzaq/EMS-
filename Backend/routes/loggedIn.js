import express from 'express';

import {login} from '../controllers/loginContorller'

const router = express.Router();


router.post('/login', login );

module.exports = router;