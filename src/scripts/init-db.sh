#!/bin/bash

echo "Waiting for MySQL to be ready..."
sleep 10

echo "Running Prisma migrations..."
npx prisma migrate deploy

echo "Running Prisma seed..."
npx prisma db seed

echo "Database initialization completed!"
