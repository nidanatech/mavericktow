import { defineConfig } from 'vite';
import { readFileSync } from 'node:fs';
import { resolve } from 'path';

export default defineConfig({
  plugins: [{
    name: 'shared-footer',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        const footer = readFileSync(resolve(__dirname, 'src/footer.html'), 'utf8');
        const content = html.includes('id="area"') ? footer.replace(' id="area"', '') : footer;
        return html.replace('<!-- site-footer -->', content);
      }
    }
  }],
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

