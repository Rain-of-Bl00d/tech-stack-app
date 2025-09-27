import React, { useState, useMemo } from "react";
import "./TechStackShowcase.css";

const TECHS = [
  { id: "python-django", name: "Django", category: "Python Framework", description: "Batteries-included web framework.", tags: ["MVC","ORM","REST"], docs: "https://www.djangoproject.com/" },
  { id: "python-fastapi", name: "FastAPI", category: "Python Framework", description: "Fast async Python API framework.", tags: ["Async","OpenAPI","High-performance"], docs: "https://fastapi.tiangolo.com/" },
  { id: "java-spring", name: "Spring Boot", category: "Java Framework", description: "Microservices framework for Java.", tags: ["Microservices","IoC","Spring Data"], docs: "https://spring.io/projects/spring-boot" },
  { id: "java-quarkus", name: "Quarkus", category: "Java Framework", description: "Kubernetes-native Java stack.", tags: ["Cloud","GraalVM","Fast-startup"], docs: "https://quarkus.io/" },
  { id: "apache-spark", name: "Apache Spark", category: "Big Data", description: "Fast cluster-computing system.", tags: ["RDD","MLlib","Streaming"], docs: "https://spark.apache.org/" },
  { id: "react-native", name: "React Native", category: "Mobile", description: "Build native mobile apps.", tags: ["iOS","Android","Cross-platform"], docs: "https://reactnative.dev/" },
  { id: "nextjs", name: "Next.js", category: "Frontend", description: "React framework for SSR & SSG.", tags: ["SSR","SSG","Edge"], docs: "https://nextjs.org/" },
  { id: "node-express", name: "Express.js", category: "Node.js Framework", description: "Minimal Node.js web framework.", tags: ["Middleware","Routing"], docs: "https://expressjs.com/" },
];

export default function TechStackShowcase() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const categories = useMemo(() => ["All", ...new Set(TECHS.map(t => t.category))], []);

  const filtered = useMemo(() => {
    return TECHS.filter(t => {
      const q = query.trim().toLowerCase();
      if (q && !(`${t.name} ${t.description} ${t.tags.join(" ")}`.toLowerCase().includes(q))) return false;
      if (category !== "All" && t.category !== category) return false;
      return true;
    });
  }, [query, category]);

  return (
    <div className="tech-stack-container">
      <header className="tech-stack-header">
        <div>
          <h1>Tech Stack Showcase</h1>
          <p>A curated list of frameworks, libraries and platforms — searchable & filterable.</p>
        </div>
      </header>

      <input
        className="search-input"
        placeholder="Search frameworks, tags or descriptions..."
        value={query}
        onChange={e => setQuery(e.target.value)}
      />

      <div style={{ marginBottom: "1rem" }}>
        {categories.map(c => (
          <button
            key={c}
            style={{ marginRight: "0.3rem", marginBottom: "0.3rem" }}
            className="button"
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <div>
        {filtered.map(t => (
          <div key={t.id} className="tech-card">
            <h3>{t.name}</h3>
            <div className="category">{t.category}</div>
            <p>{t.description}</p>
            <div>
              {t.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
            </div>
            <a href={t.docs} target="_blank" rel="noreferrer">Docs</a>
          </div>
        ))}
        {filtered.length === 0 && <div>No results — try a different search or category.</div>}
      </div>

      <footer className="footer">
        <div>Built with ❤️ of Mahadev🕉️</div>
        <div>
          <button>Privacy</button>
          <button>Terms</button>
        </div>
      </footer>
    </div>
  );
}
