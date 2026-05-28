export default function Home() {
  return (
    <div style={{
      backgroundColor: '#000',
      color: '#fff',
      minHeight: '100vh',
      fontFamily: 'Arial',
      padding: '40px',
      textAlign: 'center'
    }}>
      <h1 style={{fontSize: '50px'}}>
        Ngadla's Fragrance
      </h1>

      <p style={{fontSize: '20px', marginTop: '20px'}}>
        Luxury fragrances for confidence and elegance.
      </p>

      <div style={{
        marginTop: '50px',
        background: '#111',
        padding: '30px',
        borderRadius: '20px'
      }}>
        <h2>Midnight Oud</h2>
        <p>Rich oud with warm vanilla notes.</p>
        <h3>R899</h3>
      </div>

      <div style={{
        marginTop: '30px',
        background: '#111',
        padding: '30px',
        borderRadius: '20px'
      }}>
        <h2>Ocean Mist</h2>
        <p>Fresh aquatic fragrance with citrus tones.</p>
        <h3>R649</h3>
      </div>

      <div style={{marginTop: '60px'}}>
        <a
          href='https://wa.me/27700000000'
          style={{
            background: 'white',
            color: 'black',
            padding: '15px 30px',
            borderRadius: '10px',
            textDecoration: 'none',
            fontWeight: 'bold'
          }}
        >
          Order on WhatsApp
        </a>
      </div>
    </div>
  )
          }
