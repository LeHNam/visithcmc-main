#!/bin/bash
git pull
npm run build

pm2 stop visithcmc
pm2 delete visithcmc
pm2 start npm --name "visithcmc" -- start
