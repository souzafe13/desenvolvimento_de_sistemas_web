import {Router} from 'express';
const endpoints = Router();

endpoints.get('/nivel2/ping', (req, resp) =>{
    resp.send('pong nivel2');
})

endpoints.get('/nivel2/tabuada/:numero', (req, resp) => {

});

export default endpoints;