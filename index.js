import { registerRootComponent } from 'expo';
import { Buffer } from 'buffer';
import App from './src/App';

if (!global.Buffer) {
  global.Buffer = Buffer;
}

registerRootComponent(App);