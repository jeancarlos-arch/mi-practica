import { JUEGOS_MOCK } from './data';

function App() {
  return (
    <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
      <header style={{ padding: '2rem 0', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.5rem', color: '#fff', marginBottom: '0.5rem' }}>
          GameZone 🎮
        </h1>
        <p style={{ color: '#aaa' }}>Tu catálogo personalizado de videojuegos</p>
      </header>

      <main 
        style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
          gap: '2rem', 
          padding: '2rem 0' 
        }}
      >
        {JUEGOS_MOCK.map((juego) => (
          <div key={juego.id} className="tarjeta">
            <img 
              src={juego.imagen} 
              alt={juego.titulo} 
              className="tarjeta-img" 
            />
            <div className="tarjeta-info">
              <span className="juego-cat">{juego.categoria}</span>
              <h3 style={{ color: '#fff', marginTop: '0.5rem', fontSize: '1.25rem', marginBottom: '0.5rem' }}>
                {juego.titulo}
              </h3>
              <p style={{ color: '#var(--color-purple, #a855f7)', fontWeight: 'bold', margin: '0' }}>
                ${juego.precio}
              </p>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}

export default App;