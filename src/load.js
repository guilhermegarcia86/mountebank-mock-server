const fs = require('fs');
const path = require('path');
const axios = require('axios');
const http = require('http');

const impostersDir = path.join(__dirname, 'imposters');

function readDirRecursively(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(file => {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);
        if (stat && stat.isDirectory()) {
            results = results.concat(readDirRecursively(filePath));
        } else {
            results.push(filePath);
        }
    });
    return results;
}

function checkMountebankReady(callback) {
    const options = {
        hostname: 'localhost',
        port: 2525,
        path: '/imposters',
    };
    const req = http.request(options, (res) => {
        if (res.statusCode === 200) {
            callback(true);
        } else {
            setTimeout(() => checkMountebankReady(callback), 1000);
        }
    });
    req.on('error', (err) => {
        console.error('Error checking Mountebank status:', err);
        setTimeout(() => checkMountebankReady(callback), 1000);
    });
    req.end();
}

function loadMountebank() {
    const files = readDirRecursively(impostersDir);
    const combinedStubs = [];
    files.forEach(file => {
        const imposterConfig = require(file);
        combinedStubs.push(...imposterConfig.stubs);
    });

    const combinedImposter = {
        port: 3000,
        protocol: 'http',
        stubs: combinedStubs,
    };

    axios.post('http://localhost:2525/imposters', combinedImposter)
        .then(response => {
            console.log('Imposters loaded successfully:', response.data);
        })
        .catch(error => {
            console.error('Error loading imposters:', error);
        });

    setInterval(() => {}, 1000); // Keep the process alive
}

checkMountebankReady(loadMountebank);