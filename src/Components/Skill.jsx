import { useState } from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

export default function Skill() {
  const [activeCategory, setActiveCategory] = useState('all');

  const visibleCategories =
    activeCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((category) => category.id === activeCategory);

  return (
    <section id="skills" className="section reveal-on-scroll">
      <div className="container">
        <div className="section-header-row">
          <div className="section-header">
            <span className="section-eyebrow">Technical Arsenal</span>
            <h2 className="section-title">Skills &amp; Technologies</h2>
          </div>

          <div className="filter-group" role="tablist" aria-label="Filter skills by category">
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              className={`filter-pill ${activeCategory === 'all' ? 'is-active' : ''}`}
              onClick={() => setActiveCategory('all')}
            >
              All
            </button>
            {SKILL_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === category.id}
                className={`filter-pill ${activeCategory === category.id ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(category.id)}
              >
                {category.title.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        <div className="skills-grid">
          {visibleCategories.map((category) => (
            <article key={category.id} className="card skill-card">
              <div className="skill-card-head">
                <h3>{category.title}</h3>
                <p>{category.description}</p>
              </div>
              <ul className="skill-tags">
                {category.items.map((item) => (
                  <li key={item.name} className="skill-tag">
                    <span>{item.name}</span>
                    <small className="skill-level">{item.level}</small>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
