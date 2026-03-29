import { Studio } from 'sanity';
import config from '../../sanity.config';

// Full-screen Sanity Studio — no Navbar/Footer
export default function StudioPage() {
  return (
    <div style={{ height: '100vh', width: '100vw' }}>
      <Studio config={config} basePath="/studio" />
    </div>
  );
}
