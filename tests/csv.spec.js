import fs from 'fs';

const data = fs.readFileSync('users.csv');
console.log(data)