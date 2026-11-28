# Breltz Return Intelligence prototype

A static, frontend-only prototype for exploring reported customer-initiated return signals and reviewing product-facing claims. It uses only local HTML, CSS and JavaScript; no packages, services, API keys, backend or live Breltz data are required.

## Run locally

Open `index.html` in a browser, or serve the folder with any static file server. For example, from this directory:

```powershell
python -m http.server 8000
```

Then open `http://127.0.0.1:8000`.

On Windows, double-click `start-prototype.bat` to open the prototype and start its local server on port 8001.

## Prototype journey

Overview → Return explorer → Commuter 28L investigation → Creative & listing review. Navigation, channel-chart drill-downs, explorer filters, table-row drill-downs, review status updates and reset actions work locally.

## Data note

Approximate business figures and observations are attributed to the 26 November discovery call. Every return-explorer row and count is fabricated illustrative data, labeled in the interface. Review statuses exist only in frontend memory and are not persisted to external systems. See [PROCESS.md](PROCESS.md) for evidence, hypotheses and limitations.
