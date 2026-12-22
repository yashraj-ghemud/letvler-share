![Two code digits spin into place while a two minute ring burns down](.github/readme-assets/hero.svg)

# Letvler Share

Drop a file, get two digits, shout them across the room. Two minutes later the file is gone.

- No accounts and no links to copy.
- Codes are never handed out twice at the same time, and the file is deleted when its code expires.
- Files up to 50 MB by default. Set `MAX_FILE_MB` to change it.

## Run it

```bash
cd backend && npm install && npm start
# in another terminal
cd frontend && npm install && npm run dev
```

## Good to know

- To use your own backend, set `VITE_BACKEND_URL` for the frontend.
- Two digits are easy to guess. That suits a classroom, not your passport scan.

---

Made by [Yashraj Ghemud](https://github.com/yashraj-ghemud).
