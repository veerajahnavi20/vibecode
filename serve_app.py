#!/usr/bin/env python3
"""
Simple HTTP server to serve the Cinematic Selfie Transformer web app
"""

import http.server
import socketserver
import webbrowser
import os
import sys

def main():
    PORT = 8000
    
    # Change to the directory containing the HTML file
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    
    # Check if the HTML file exists
    if not os.path.exists('cinematic_selfie_web.html'):
        print("❌ Error: cinematic_selfie_web.html not found!")
        return 1
    
    class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
        def end_headers(self):
            # Add CORS headers for better compatibility
            self.send_header('Access-Control-Allow-Origin', '*')
            self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
            self.send_header('Access-Control-Allow-Headers', 'Content-Type')
            super().end_headers()
        
        def do_GET(self):
            # Serve the HTML file as index
            if self.path == '/':
                self.path = '/cinematic_selfie_web.html'
            return super().do_GET()
    
    try:
        with socketserver.TCPServer(("", PORT), MyHTTPRequestHandler) as httpd:
            print(f"🎬 Cinematic Selfie Transformer is running!")
            print(f"📱 Open your browser and go to: http://localhost:{PORT}")
            print(f"💡 Or click the link below to open automatically:")
            print(f"   http://localhost:{PORT}")
            print(f"\n🛑 Press Ctrl+C to stop the server")
            
            # Try to open the browser automatically
            try:
                webbrowser.open(f'http://localhost:{PORT}')
            except:
                pass
            
            httpd.serve_forever()
            
    except KeyboardInterrupt:
        print(f"\n👋 Server stopped. Thanks for using Cinematic Selfie Transformer!")
        return 0
    except OSError as e:
        if e.errno == 48:  # Address already in use
            print(f"❌ Port {PORT} is already in use. Try a different port:")
            print(f"   python serve_app.py --port 8001")
        else:
            print(f"❌ Error starting server: {e}")
        return 1

if __name__ == "__main__":
    exit(main())