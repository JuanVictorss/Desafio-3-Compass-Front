import React, { FormEvent, useState } from "react";

interface RegisteredDriver {
  firstName: string;
  lastName: string;
  email: string;
  country: string;
  city: string;
  ownCar: boolean;
  carTypes: string[];
}

const CITIES_BY_COUNTRY: Record<string, string[]> = {
  Brasil: ["Recife", "Natal", "São Paulo", "Rio de Janeiro", "Fortaleza"],
  Spain: ["Madrid", "Barcelona", "Valencia", "Sevilla"],
  USA: ["New York", "Miami", "San Francisco", "Austin"],
};

const TIERS = [
  {
    name: "Basic",
    rate: 2.2,
    desc: "O melhor equilíbrio entre economia e agilidade para os trajetos do dia a dia.",
  },
  {
    name: "Comfort",
    rate: 3.1,
    desc: "Sedãs espaçosos com ar-condicionado digital e motoristas nota máxima.",
  },
  {
    name: "Business",
    rate: 4.5,
    desc: "Viagens executivas silenciosas ideais para reuniões e traslados corporativos.",
  },
  {
    name: "Deluxe",
    rate: 6.8,
    desc: "Experiência premium sem concessões com veículos de luxo.",
  },
];

const CAR_OPTIONS = ["Sedan", "SUV/Van", "Semi Luxury", "Luxury Car"];
const STORAGE_KEY = "myride_demo_drivers_v1";
const API_URL = import.meta.env.VITE_API_URL || "";

function loadStoredDrivers(): RegisteredDriver[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [selectedTier, setSelectedTier] = useState("Comfort");
  const [rideEstimate, setRideEstimate] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    country: "Brasil",
    city: "Recife",
    referralCode: "",
    ownCar: true,
    carTypes: ["Sedan"] as string[],
  });

  const [drivers, setDrivers] = useState<RegisteredDriver[]>(loadStoredDrivers);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");

  const handleEstimate = (e: FormEvent) => {
    e.preventDefault();
    if (!pickup.trim() || !destination.trim()) return;
    const pseudoKm = Math.max(3.5, ((pickup.length + destination.length) % 18) + 4.2);
    const tier = TIERS.find((t) => t.name === selectedTier) || TIERS[0];
    const total = (5.5 + pseudoKm * tier.rate).toFixed(2);
    setRideEstimate(
      `${tier.name}: ~${pseudoKm.toFixed(1)} km entre "${pickup}" e "${destination}" · Tarifa estimada R$ ${total}`
    );
  };

  const toggleCarType = (carType: string) => {
    setFormData((prev) => {
      const exists = prev.carTypes.includes(carType);
      const next = exists
        ? prev.carTypes.filter((t) => t !== carType)
        : [...prev.carTypes, carType];
      return { ...prev, carTypes: next };
    });
  };

  const handleCountryChange = (country: string) => {
    const cities = CITIES_BY_COUNTRY[country] || ["Natal"];
    setFormData((prev) => ({
      ...prev,
      country,
      city: cities[0],
    }));
  };

  const handleDriverSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (formData.carTypes.length === 0) {
      setFormError("Selecione pelo menos um tipo de veículo.");
      return;
    }

    if (API_URL) {
      try {
        const resp = await fetch(`${API_URL}/api/submit-form`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
        if (!resp.ok) {
          const msg = await resp.json().catch(() => null);
          setFormError(msg?.message || "Erro ao enviar cadastro para a API.");
          return;
        }
      } catch {
        // Fallback transparente para modo demo offline
      }
    }

    const exists = drivers.some(
      (d) => d.email.toLowerCase() === formData.email.trim().toLowerCase()
    );
    if (exists) {
      setFormError("Este e-mail já está cadastrado na demonstração.");
      return;
    }

    const nextDrivers = [
      {
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        email: formData.email.trim().toLowerCase(),
        country: formData.country,
        city: formData.city,
        ownCar: formData.ownCar,
        carTypes: formData.carTypes,
      },
      ...drivers,
    ];
    setDrivers(nextDrivers);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextDrivers));
    setSubmitted(true);
  };

  return (
    <div className="myride-page">
      <header className="topbar">
        <a href="#top" className="logo">
          my<span>RIDE</span>
        </a>
        <ul className="nav-links">
          <li><a href="#top" className="active">Início</a></li>
          <li><a href="#simulador">Simular Corrida</a></li>
          <li><a href="#categorias">Categorias</a></li>
          <li><a href="#motorista">Seja Motorista</a></li>
        </ul>
      </header>

      <section className="hero" id="simulador">
        <div className="hero-art" aria-hidden="true">
          <svg viewBox="0 0 420 230" width="100%" height="210">
            <rect x="25" y="175" width="370" height="8" rx="4" fill="#3d3d3d" />
            <path
              d="M75 150 L115 95 Q130 78 158 78 L255 78 Q282 78 302 102 L345 145 Q362 150 362 165 L362 172 L62 172 L62 156 Q62 150 75 150 Z"
              fill="#fba403"
            />
            <path d="M128 90 L198 90 L198 125 L102 125 Z" fill="#1f1f1f" />
            <path d="M210 90 L272 90 L295 125 L210 125 Z" fill="#1f1f1f" />
            <circle cx="122" cy="172" r="24" fill="#181818" stroke="#dcdcdc" strokeWidth="6" />
            <circle cx="298" cy="172" r="24" fill="#181818" stroke="#dcdcdc" strokeWidth="6" />
            <rect x="182" y="64" width="48" height="13" rx="4" fill="#ffffff" />
          </svg>
        </div>

        <div className="hero-copy">
          <span className="eyebrow">Precisa de uma corrida?</span>
          <h1>Viaje com conforto no myRIDE agora!</h1>

          <form className="booking-card" onSubmit={handleEstimate}>
            <h2>Simular corrida instantânea</h2>
            <input
              className="input-field"
              type="text"
              placeholder="Local de partida (ex.: Aeroporto do Recife)"
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
              required
            />
            <input
              className="input-field"
              type="text"
              placeholder="Seu destino (ex.: Porto Digital)"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              required
            />
            <select
              className="select-field"
              value={selectedTier}
              onChange={(e) => setSelectedTier(e.target.value)}
            >
              {TIERS.map((t) => (
                <option key={t.name} value={t.name}>
                  Categoria {t.name} (R$ {t.rate.toFixed(2)}/km)
                </option>
              ))}
            </select>
            <button type="submit" className="btn-gold">
              CALCULAR CORRIDA
            </button>

            {rideEstimate && <div className="estimate-box">{rideEstimate}</div>}
          </form>
        </div>
      </section>

      <section className="classes-section" id="categorias">
        <div className="section-heading">
          <span>Por que viajar conosco?</span>
          <h2>Categorias pensadas para cada momento</h2>
        </div>

        <ul className="tiers-grid">
          {TIERS.map((tier) => (
            <li key={tier.name} className="tier-card">
              <div className="tier-icon">✦</div>
              <h3>{tier.name}</h3>
              <p>{tier.desc}</p>
              <span className="tier-price">A partir de R$ {tier.rate.toFixed(2)} / km</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="driver-section" id="motorista">
        {!submitted ? (
          <>
            <div className="driver-header">
              <div>
                <h2>Dirija com o MyRide</h2>
                <p>
                  Cadastre-se como motorista parceiro usando o formulário abaixo.
                  Nossa equipe retorna em até 48 horas.
                </p>
              </div>
            </div>

            <form className="driver-form" onSubmit={handleDriverSubmit}>
              <div className="form-grid-2">
                <input
                  className="input-field"
                  type="text"
                  placeholder="Nome"
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  required
                />
                <input
                  className="input-field"
                  type="text"
                  placeholder="Sobrenome"
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  required
                />
              </div>

              <input
                className="input-field"
                type="email"
                placeholder="Endereço de E-mail"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />

              <div className="form-grid-2">
                <select
                  className="select-field"
                  value={formData.country}
                  onChange={(e) => handleCountryChange(e.target.value)}
                  aria-label="País"
                >
                  {Object.keys(CITIES_BY_COUNTRY).map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>

                <select
                  className="select-field"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  aria-label="Cidade"
                >
                  {(CITIES_BY_COUNTRY[formData.country] || []).map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>

              <input
                className="input-field"
                type="text"
                placeholder="Código de Indicação (opcional)"
                value={formData.referralCode}
                onChange={(e) => setFormData({ ...formData, referralCode: e.target.value })}
              />

              <label className="switch-row">
                <span>Possuo veículo próprio</span>
                <input
                  type="checkbox"
                  checked={formData.ownCar}
                  onChange={(e) => setFormData({ ...formData, ownCar: e.target.checked })}
                />
              </label>

              <div>
                <p style={{ marginBottom: "0.5rem", fontSize: "0.9rem", color: "#ccc" }}>
                  Selecione a categoria do seu veículo:
                </p>
                <div className="car-types-grid">
                  {CAR_OPTIONS.map((opt) => {
                    const active = formData.carTypes.includes(opt);
                    return (
                      <button
                        type="button"
                        key={opt}
                        className={`car-type-chip ${active ? "selected" : ""}`}
                        onClick={() => toggleCarType(opt)}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>

              {formError && <p style={{ color: "#ff7b72", fontWeight: 600 }}>{formError}</p>}

              <button type="submit" className="btn-gold">
                ENVIAR CADASTRO DE MOTORISTA
              </button>
            </form>
          </>
        ) : (
          <div className="success-card">
            <h2 style={{ color: "#fba403" }}>Cadastro recebido com sucesso!</h2>
            <p>
              Obrigado, <strong>{formData.firstName}</strong>! Seus dados para{" "}
              {formData.city} ({formData.country}) foram registrados.
            </p>
            <button
              type="button"
              className="btn-gold"
              onClick={() => {
                setSubmitted(false);
                setFormData({ ...formData, firstName: "", lastName: "", email: "" });
              }}
            >
              Cadastrar outro motorista
            </button>
          </div>
        )}

        {drivers.length > 0 && (
          <div className="drivers-list">
            <h3>Motoristas cadastrados nesta sessão ({drivers.length})</h3>
            {drivers.map((d) => (
              <span key={d.email} className="driver-badge">
                {d.firstName} {d.lastName} · {d.city}/{d.country} ({d.carTypes.join(", ")})
              </span>
            ))}
          </div>
        )}
      </section>

      <footer className="footer">
        <div>
          <strong style={{ color: "#fba403" }}>myRIDE</strong> — Desafio Fullstack TypeScript (React + Express + MySQL + Docker)
        </div>
        <div>
          <a
            href="https://github.com/JuanVictorss/Desafio-3-Compass-Front"
            target="_blank"
            rel="noreferrer"
            style={{ color: "#fba403" }}
          >
            Repositório GitHub
          </a>
        </div>
      </footer>
    </div>
  );
}