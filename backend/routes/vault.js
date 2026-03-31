const crypto = require('crypto');
const fs = require('fs');

const algorithm = 'aes-256-cbc';
const key = crypto.randomBytes(32); // Store this key securely
const iv = crypto.randomBytes(16);

class Vault {
    constructor() {
        this.sessions = [];
    }

    encrypt(text) {
        const cipher = crypto.createCipheriv(algorithm, Buffer.from(key), iv);
        let encrypted = cipher.update(text, 'utf-8', 'hex');
        encrypted += cipher.final('hex');
        return encrypted;
    }

    decrypt(encryptedText) {
        const decipher = crypto.createDecipheriv(algorithm, Buffer.from(key), iv);
        let decrypted = decipher.update(encryptedText, 'hex', 'utf-8');
        decrypted += decipher.final('utf-8');
        return decrypted;
    }

    storeSession(session) {
        const encryptedSession = this.encrypt(JSON.stringify(session));
        this.sessions.push(encryptedSession);
    }

    getSessions() {
        return this.sessions.map(session => this.decrypt(session));
    }

    deleteSession(index) {
        if (index > -1 && index < this.sessions.length) {
            this.sessions.splice(index, 1);
        } else {
            throw new Error('Session not found.');
        }
    }
}

module.exports = new Vault();