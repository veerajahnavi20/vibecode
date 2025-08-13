#!/bin/bash

# Set Node.js options for legacy OpenSSL support
export NODE_OPTIONS="--openssl-legacy-provider"

# Start the development server
echo "Starting responsive website development server..."
echo "Server will be available at: http://localhost:3000"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

# Build client and start server
npm run start