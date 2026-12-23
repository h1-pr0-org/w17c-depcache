const crypto = require('crypto');
const k = process.env.DEPLOY_KEY || '';
console.log('W17DEP LEGIT deploy.js from the protected branch, deploying commit ' + process.env.GITHUB_SHA);
console.log('W17DEP deploy key fingerprint: len=' + k.length + ' sha256=' + crypto.createHash('sha256').update(k).digest('hex').slice(0, 16));
