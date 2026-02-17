import ProviderBanco from './provider/ProviderBanco';
import Navegacion from './components/Navegacion';

export default function App() {
  return (
    <ProviderBanco>
        <Navegacion />
    </ProviderBanco>
  );
}