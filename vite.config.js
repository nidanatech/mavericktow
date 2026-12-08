import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        privateService: resolve(__dirname, 'private-service.html'),
        residentialService: resolve(__dirname, 'residential-service.html'),
        commercialService: resolve(__dirname, 'commercial-service.html'),
        faq: resolve(__dirname, 'faq.html'),
        emergencyTowing: resolve(__dirname, 'emergency-towing.html'),
        roadsideAssistance: resolve(__dirname, 'roadside-assistance.html'),
        vehicleRecovery: resolve(__dirname, 'vehicle-recovery.html'),
        propertyPartners: resolve(__dirname, 'property-partners.html'),
        serviceAreas: resolve(__dirname, 'service-areas.html')
      }
    }
  }
});

