# Airline Travel Assistant

A Next.js flight search prototype app with a Selenium testing script, ensuring high-quality product.

---

## 🚀 Getting Started

### 1) Clone & Open
```bash
git clone <your-repo-url>
cd Airline-Travel-Assistant
code .
```

> ✅ This project uses **Next.js (App Router)** and is located under `airline-travel-assistant/`.

### 2) Install Dependencies
```bash
cd airline-travel-assistant
npm install
```

### 3) Configure Environment Variables
The app requires a SerpAPI key for flight search results.

Create a file at `airline-travel-assistant/.env.local`:
```env
SERP_API_KEY=your_actual_api_key_here
```

> ℹ️ You can obtain a key at: https://serpapi.com/

### 4) Run the Development Server
```bash
npm run dev
```

Then open: http://localhost:3000

---

## 🧪 Selenium Test (Optional)
A Selenium script is included to automate a flight search flow.

### 1) Install Python Dependencies
```bash
pip install selenium webdriver-manager
```

### 2) Create the Test Script
Create `test_flight_search.py` in the project root (next to `package.json`) and add the Selenium test logic.

> ✅ (Tip) The repo already contains a `test_flight_search.py` file under `airline-travel-assistant/`.

### 3) Start the App
Make sure the Next.js server is running:
```bash
npm run dev
```

### 4) Run the Selenium Test
```bash
python test_flight_search.py
```

---

## 🧱 Project Structure

```
airline-travel-assistant/
  ├─ public/
  │   └─ airportCodes.json
  ├─ src/
  │   ├─ app/
  │   │   ├─ api/flights/route.ts
  │   │   ├─ page.tsx
  │   │   └─ layout.tsx
  │   └─ components/
  │       ├─ FlightSearchForm.tsx
  │       ├─ FlightResults.tsx
  │       └─ ui/
  ├─ test_flight_search.py
  ├─ package.json
  └─ tsconfig.json
```

---

## 🛠️ Notes
- The UI uses Tailwind CSS and Next.js App Router.
- API calls are proxied through `src/app/api/flights/route.ts`.

---

## ✅ Troubleshooting
- **App won’t start**: Make sure you are in `airline-travel-assistant/` and ran `npm install`.
- **Connection refused in Selenium**: Verify `http://localhost:3000` is reachable and update the base URL in your test script if needed.
- **Python module errors**: Ensure you installed packages to the same Python interpreter you use to run the script.
