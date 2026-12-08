import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        emergencyTowing: resolve(__dirname, 'emergency-towing.html'),
        roadsideAssistance: resolve(__dirname, 'roadside-assistance.html'),
        vehicleRecovery: resolve(__dirname, 'vehicle-recovery.html'),
        propertyPartners: resolve(__dirname, 'property-partners.html'),
        serviceAreas: resolve(__dirname, 'service-areas.html')
      }
    }
  }
});

