// capacitor.config.ts
import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.notefusion.app',
  appName: 'NoteFusion',
  webDir: 'www',
  server: {
    androidScheme: 'https'
  },
  plugins: {
    Camera: {
      android: {
        allowEdit: false,
        saveToGallery: true,
        promptLabelHeader: 'Take a photo of your notes',
        promptLabelPhoto: 'From Gallery',
        promptLabelPicture: 'Take Photo'
      }
    },
    Filesystem: {
      android: {
        directory: 'DOCUMENTS'
      }
    }
  }
};

export default config;