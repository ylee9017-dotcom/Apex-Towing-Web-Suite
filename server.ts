import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createDispatchTicket, validatePhone } from './src/utils/dispatch.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Emergency Dispatch API endpoint (placeholder for SMS/Email dispatch webhook integration)
  app.post('/api/dispatch', (req, res) => {
    const { customerName, phone, vehicle, issueType, location, coordinates } = req.body ?? {};

    if (!customerName || !phone || !validatePhone(String(phone)) || !vehicle || !location) {
      res.status(400).json({ error: 'Missing or invalid required dispatch fields.' });
      return;
    }

    const ticket = createDispatchTicket({
      customerName: String(customerName),
      phone: String(phone),
      vehicle: String(vehicle),
      issueType: String(issueType || '24/7 Emergency Flatbed Tow'),
      location: String(location),
      coordinates: coordinates && typeof coordinates.lat === 'number' && typeof coordinates.lng === 'number'
        ? { lat: coordinates.lat, lng: coordinates.lng }
        : undefined
    });

    // Note: Email/SMS dispatch notifications (e.g., SendGrid/Twilio) trigger here using server-side env vars
    res.status(201).json({
      success: true,
      ticket,
      dispatchEmailTarget: 'dispatch@apextowingtx.com'
    });
  });

  // Commercial Fleet B2B Quote API endpoint
  app.post('/api/fleet-quote', (req, res) => {
    const { companyName, contactName, email, phone, fleetSize, vehicleTypes } = req.body ?? {};
    if (!companyName || !contactName || !email || !phone) {
      res.status(400).json({ error: 'Missing required commercial account fields.' });
      return;
    }

    res.status(201).json({
      success: true,
      referenceId: `FLT-${Math.floor(1000 + Math.random() * 9000)}`,
      companyName,
      fleetSize,
      vehicleTypes
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Apex Pro Towing server running on http://localhost:${PORT}`);
  });
}

startServer();
