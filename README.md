# WatchStore

React + Vite client and Node + Express + MongoDB server in separate folders.

## Important install note

This ZIP does not include `node_modules`, `dist`, or `package-lock.json` files. Run a fresh install on your computer.

If npm ever tries to download from `packages.applied-caas-gateway1.internal.api.openai.org`, delete old `package-lock.json` files and run:

```bash
npm config set registry https://registry.npmjs.org/
```

## Setup

Create `server/.env`:

```env
MONGODB_URI=your_mongodb_connection_string
PORT=5000
CLIENT_ORIGIN=http://localhost:5173
```

Install dependencies:

```bash
npm run install-all
```

Or on Windows, double-click:

```text
clean-install.bat
```

## Run

Terminal 1:

```bash
npm run server
```

Terminal 2:

```bash
npm run client
```

Website:

```text
http://localhost:5173
```

Hidden add product page:

```text
http://localhost:5173/add-product
```

Products page:

```text
http://localhost:5173/products
```
