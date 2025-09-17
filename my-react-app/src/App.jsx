import React, { useState } from 'react';

function App() {
  const [page, setPage] = useState('home');

  // Home sadaļas piemērs ar pogām (šajā gadījumā tikai vienkārša uzdevuma piemērs)
  const Home = () => {
    const [activeIndex, setActiveIndex] = useState(null);

    const buttons = ['Poga 1', 'Poga 2', 'Poga 3'];

    return (
      <div>
        {buttons.map((btn, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            style={{
              backgroundColor: activeIndex === index ? 'red' : 'white',
              color: activeIndex === index ? 'white' : 'black',
              marginRight: '10px',
              padding: '10px 20px',
              border: '1px solid black',
              cursor: 'pointer',
            }}
          >
            {btn}
          </button>
        ))}
      </div>
    );
  };

  // About sadaļa ar boilerplate tekstu
  const About = () => (
    <div>
      <h2>About</h2>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
      </p>
    </div>
  );

  // Contact sadaļa ar formu
  const Contact = () => {
    const [formData, setFormData] = useState({
      name: '',
      email: '',
      message: '',
    });

    const handleChange = (e) => {
      setFormData({
        ...formData,
        [e.target.name]: e.target.value,
      });
    };

    const handleSubmit = (e) => {
      e.preventDefault(); // nepārlādē lapu
      console.log('Formas dati:', formData);
      alert('Form submitted! Check console for data.');
      // pēc vajadzības var šeit notīrīt formu vai veikt citas darbības
    };

    return (
      <div>
        <h2>Contact</h2>
        <form onSubmit={handleSubmit}>
          <div>
            <label>
              Vārds:
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </label>
          </div>
          <div>
            <label>
              E-pasts:
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </label>
          </div>
          <div>
            <label>
              Ziņa:
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
              />
            </label>
          </div>
          <button type="submit">Sūtīt</button>
        </form>
      </div>
    );
  };

  return (
    <div style={{ padding: '20px' }}>
      <nav style={{ marginBottom: '20px' }}>
        <button onClick={() => setPage('home')} disabled={page === 'home'}>Home</button>
        <button onClick={() => setPage('about')} disabled={page === 'about'}>About</button>
        <button onClick={() => setPage('contact')} disabled={page === 'contact'}>Contact</button>
      </nav>

      {page === 'home' && <Home />}
      {page === 'about' && <About />}
      {page === 'contact' && <Contact />}
    </div>
  );
}

export default App;
