import express from 'express';
import multer  from 'multer';
import cors    from 'cors';
import fs      from 'fs';
import path    from 'path';
import axios   from 'axios';
import jwt     from 'jsonwebtoken'
import bcrypt  from 'bcryptjs';

const args = process.argv.slice(2)
let users = []
if (fs.existsSync("users.json")) {
    users = JSON.parse(fs.readFileSync("users.json"))
}

const hashedPassword = await bcrypt.hash(args[1], 10);
users.push({ email: args[0], password: hashedPassword });
fs.writeFileSync("users.json", JSON.stringify(users));
console.log(`user ${args[0]} added! Total users: ${users.length}`)
