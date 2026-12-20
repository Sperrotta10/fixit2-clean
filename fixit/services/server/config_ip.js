import { API_IP, API_PORT } from '@env';

class Globals {
    constructor() {
        this.ip = API_IP || 'localhost';
        this.port = API_PORT || '3000';
    }

    getIp() {
        return this.ip;
    }

    getPort() {
        return this.port;
    }
}

export default new Globals();
