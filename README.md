# Arcadia OS Judge Portal (React + Vite)

    npm install
    npm run dev      # http://localhost:5173
    npm run build    # static site in dist/ (works from any static host)

Edit `src/config.js` to set download URLs, file sizes and real SHA-256 checksums.
Simulator logic lives in `src/components/Sandbox.jsx` (dispatch) and `src/lib/enclave.js` (receipts).
To connect the dispatcher to a real daemon, replace the receipt step in `dispatch()` with a `fetch` to `http://127.0.0.1:8080/api/v1/jobs/submit`.
