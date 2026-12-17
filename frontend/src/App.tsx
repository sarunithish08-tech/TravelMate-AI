
import { useState, type FormEvent } from 'react';
import './App.css';

interface TravelPlan {
  from: string;
  destination: string;
  date: string;
  budget: number;
  transport: string;
  status: string;
}

function App() {
  const [from, setFrom] = useState('');
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState('');
  const [budget, setBudget] = useState('');
  const [transport, setTransport] = useState('All');

  const [plan, setPlan] = useState<TravelPlan | null>(null);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const today = new Date().toLocaleDateString('en-CA');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setPlan(null);
    setMessage('');

    try {
      const response = await fetch('http://localhost:5000/api/plan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from,
          destination,
          date,
          budget,
          transport,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to process your request.');
      }

      setPlan(data.plan);
      setMessage(data.message);

    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : 'Unable to connect to the server.'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">

      {/* Navigation */}
      <nav className="navbar">
        <a href="#home" className="logo">
          TravelMate<span> AI</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#planner">Plan Trip</a>
        </div>

        <a href="#planner" className="nav-button">
          Get Started
        </a>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">

        <div className="hero-content">
          <div className="tag">
            YOUR PERSONAL AI TRAVEL ASSISTANT
          </div>

          <h1>
            Your Journey.<br />
            Your Budget.<br />
            <span>Handled by AI.</span>
          </h1>

          <p>
            Plan smarter journeys, compare transportation options
            and make better travel decisions with TravelMate AI.
          </p>

          <div className="hero-buttons">
            <a href="#planner" className="primary-button">
              Plan Your Journey →
            </a>

            <a href="#features" className="secondary-button">
              Explore Features
            </a>
          </div>

          <div className="trust-text">
            Smart Planning · Better Decisions · More Freedom
          </div>
        </div>

        <div className="hero-card">
          <div className="card-top">
            <span>✦ TRAVELMATE AI</span>
            <span className="status">● Ready</span>
          </div>

          <h2>Your next journey starts here.</h2>

          <div className="travel-item">
            <span>📍</span>
            <div>
              <small>DESTINATION</small>
              <strong>Choose where to go</strong>
            </div>
          </div>

          <div className="travel-item">
            <span>🚆</span>
            <div>
              <small>TRANSPORT</small>
              <strong>Train, Bus or Flight</strong>
            </div>
          </div>

          <div className="travel-item">
            <span>💰</span>
            <div>
              <small>YOUR BUDGET</small>
              <strong>Travel within your budget</strong>
            </div>
          </div>
        </div>

      </section>

      {/* Planner Section */}
      <section className="planner" id="planner">

        <div className="section-heading">
          <span>START YOUR JOURNEY</span>
          <h2>Where would you like to go?</h2>
          <p>Enter your travel details to create a travel request.</p>
        </div>

        <form className="planner-form" onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Starting Location</label>
            <input
              type="text"
              placeholder="e.g. Chennai"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Destination</label>
            <input
              type="text"
              placeholder="e.g. Bangalore"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Travel Date</label>
            <input
              type="date"
              min={today}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Maximum Budget (₹)</label>
            <input
              type="number"
              min="1"
              placeholder="e.g. 3000"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Preferred Transport</label>

            <select
              value={transport}
              onChange={(e) => setTransport(e.target.value)}
            >
              <option value="All">All Transport Types</option>
              <option value="Train">Train</option>
              <option value="Bus">Bus</option>
              <option value="Flight">Flight</option>
            </select>
          </div>

          <button
            type="submit"
            className="plan-button"
            disabled={loading}
          >
            {loading ? 'Processing...' : 'Find My Travel Plan →'}
          </button>

        </form>

        {/* Result Section */}
        {message && (
          <div className="result-card">
            <h2>
              {plan ? 'Your Travel Request' : 'TravelMate AI Response'}
            </h2>

            <p>{message}</p>

            {plan && (
              <div className="plan-details">
                <div>
                  <small>FROM</small>
                  <strong>{plan.from}</strong>
                </div>

                <div>
                  <small>DESTINATION</small>
                  <strong>{plan.destination}</strong>
                </div>

                <div>
                  <small>TRAVEL DATE</small>
                  <strong>{plan.date}</strong>
                </div>

                <div>
                  <small>BUDGET</small>
                  <strong>₹{plan.budget.toLocaleString('en-IN')}</strong>
                </div>

                <div>
                  <small>TRANSPORT</small>
                  <strong>{plan.transport}</strong>
                </div>
              </div>
            )}

            {plan && (
              <p className="demo-note">
                Your request has been recorded. Live ticket prices,
                availability and booking are not connected yet.
              </p>
            )}
          </div>
        )}

      </section>

      {/* Features */}
      <section className="features" id="features">

        <div className="section-heading">
          <span>WHAT MAKES US DIFFERENT</span>
          <h2>Travel planning, reimagined.</h2>
        </div>

        <div className="feature-grid">

          <div className="feature-card">
            <div className="feature-icon">🤖</div>
            <h3>Intelligent Planning</h3>
            <p>Build travel plans around your requirements.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">💸</div>
            <h3>Smart Budgeting</h3>
            <p>Set a travel budget before choosing your journey.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🚆</div>
            <h3>Transport Choices</h3>
            <p>Select trains, buses, flights or all transport types.</p>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="logo">
          TravelMate<span> AI</span>
        </div>

        <p>Your Schedule. Your Budget. Your Journey.</p>

        <small>© 2026 TravelMate AI. All rights reserved.</small>
      </footer>

    </div>
  );
}

export default App;
