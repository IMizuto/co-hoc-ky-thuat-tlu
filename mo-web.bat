@echo off
title On tap Co hoc Ky thuat TLU - Localhost
start "" http://127.0.0.1:8765/
D:\Python\python.EXE -m http.server 8765 --bind 127.0.0.1 --directory "%~dp0web"
