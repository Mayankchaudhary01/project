import { useNavigate } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    try {
      navigate('/about');
    } catch {
      navigate('/');
    }
  };

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to Our Tuition Classes</h1>
          <p>Empowering students with quality education and personalized learning.</p>
          <button className="btn-primary" onClick={handleGetStarted}>Get Started</button>
        </div>
        <div className="hero-image">
          <img src="/tuition-center-new.jpg" alt="Tuition Center" />
        </div>
      </section>


    </div>
  );
};

export default Home;
