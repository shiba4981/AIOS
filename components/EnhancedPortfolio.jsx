import { useState, useEffect, useMemo } from 'react';
import { portfolioProjects, portfolioCategories, portfolioTechnologies, portfolioStats } from '../data/portfolio';
import PortfolioFilters from './PortfolioFilters';
import PortfolioModal from './PortfolioModal';

export default function EnhancedPortfolio() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedTech, setSelectedTech] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [visibleProjects, setVisibleProjects] = useState(6);
  const [isLoading, setIsLoading] = useState(false);

  // Filter and sort projects
  const filteredAndSortedProjects = useMemo(() => {
    let filtered = portfolioProjects.filter(project => {
      // Category filter
      if (selectedCategory !== 'All' && project.category !== selectedCategory) {
        return false;
      }

      // Technology filter
      if (selectedTech && !project.technologies.some(tech => 
        tech.toLowerCase().includes(selectedTech.toLowerCase())
      )) {
        return false;
      }

      // Search filter
      if (searchTerm) {
        const searchLower = searchTerm.toLowerCase();
        const searchableText = [
          project.title,
          project.description,
          project.client,
          project.category,
          ...project.tags,
          ...project.technologies
        ].join(' ').toLowerCase();
        
        if (!searchableText.includes(searchLower)) {
          return false;
        }
      }

      return true;
    });

    // Sort projects
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'featured':
          if (a.featured && !b.featured) return -1;
          if (!a.featured && b.featured) return 1;
          return new Date(b.year) - new Date(a.year);
        case 'newest':
          return new Date(b.year) - new Date(a.year);
        case 'oldest':
          return new Date(a.year) - new Date(b.year);
        case 'title':
          return a.title.localeCompare(b.title);
        case 'client':
          return a.client.localeCompare(b.client);
        default:
          return 0;
      }
    });

    return filtered;
  }, [selectedCategory, selectedTech, searchTerm, sortBy]);

  // Projects to display (with pagination)
  const displayedProjects = filteredAndSortedProjects.slice(0, visibleProjects);

  // Handle filter changes
  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setVisibleProjects(6); // Reset pagination when filters change
  };

  const handleTechChange = (tech) => {
    setSelectedTech(tech);
    setVisibleProjects(6);
  };

  const handleSearchChange = (term) => {
    setSearchTerm(term);
    setVisibleProjects(6);
  };

  const handleSortChange = (sort) => {
    setSortBy(sort);
    setVisibleProjects(6);
  };

  const handleClearFilters = () => {
    setSelectedCategory('All');
    setSelectedTech(null);
    setSearchTerm('');
    setSortBy('featured');
    setVisibleProjects(6);
  };

  // Load more projects
  const loadMoreProjects = () => {
    setIsLoading(true);
    setTimeout(() => {
      setVisibleProjects(prev => Math.min(prev + 6, filteredAndSortedProjects.length));
      setIsLoading(false);
    }, 300);
  };

  // Open project modal
  const openProjectModal = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  // Close modal
  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedProject(null), 300);
  };

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isModalOpen) {
        closeModal();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isModalOpen]);

  return (
    <section id="portfolio" className="portfolio-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <h2 className="text-ultra-gradient">Our Portfolio</h2>
          <p className="muted">Showcasing our best work across all services</p>
          
          {/* Portfolio Stats */}
          <div className="portfolio-stats">
            <div className="stat-item">
              <span className="stat-number">{portfolioStats.totalProjects}+</span>
              <span className="stat-label">Projects</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{portfolioStats.totalClients}+</span>
              <span className="stat-label">Happy Clients</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{portfolioStats.averageSatisfaction}</span>
              <span className="stat-label">Satisfaction</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{portfolioStats.yearsInBusiness}</span>
              <span className="stat-label">Years Experience</span>
            </div>
          </div>
        </div>

        {/* Portfolio Filters */}
        <PortfolioFilters
          categories={portfolioCategories}
          technologies={portfolioTechnologies}
          selectedCategory={selectedCategory}
          selectedTech={selectedTech}
          searchTerm={searchTerm}
          sortBy={sortBy}
          onCategoryChange={handleCategoryChange}
          onTechChange={handleTechChange}
          onSearchChange={handleSearchChange}
          onSortChange={handleSortChange}
          onClearFilters={handleClearFilters}
        />

        {/* Results Info */}
        <div className="portfolio-results-info">
          <p className="results-summary">
            Showing {displayedProjects.length} of {filteredAndSortedProjects.length} projects
            {selectedCategory !== 'All' && ` in ${selectedCategory}`}
            {selectedTech && ` using ${selectedTech}`}
            {searchTerm && ` matching "${searchTerm}"`}
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="portfolio-grid-enhanced">
          {displayedProjects.map((project, index) => (
            <div 
              key={project.id} 
              className={`portfolio-card-enhanced ${project.featured ? 'featured' : ''}`}
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => openProjectModal(project)}
            >
              <div className="portfolio-card-image">
                <img 
                  src={project.image} 
                  alt={project.title}
                  loading="lazy"
                />
                <div className="portfolio-card-overlay">
                  <div className="portfolio-card-content">
                    <div className="portfolio-card-header">
                      <h3>{project.title}</h3>
                      <span className="portfolio-category">{project.category}</span>
                    </div>
                    <p className="portfolio-description">{project.description}</p>
                    
                    <div className="portfolio-card-tags">
                      {project.tags.slice(0, 3).map((tag, tagIndex) => (
                        <span key={tagIndex} className="portfolio-tag">{tag}</span>
                      ))}
                      {project.tags.length > 3 && (
                        <span className="portfolio-tag-more">+{project.tags.length - 3}</span>
                      )}
                    </div>

                    <div className="portfolio-card-meta">
                      <span className="portfolio-client">{project.client}</span>
                      <span className="portfolio-year">{project.year}</span>
                    </div>

                    <div className="portfolio-card-actions">
                      <button className="btn-primary portfolio-view-btn">
                        View Details
                      </button>
                      {project.featured && (
                        <span className="featured-badge">Featured</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Stats Overlay */}
              <div className="portfolio-quick-stats">
                {Object.entries(project.results).slice(0, 2).map(([key, value]) => (
                  <div key={key} className="quick-stat">
                    <span className="quick-stat-value">{value}</span>
                    <span className="quick-stat-label">
                      {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Load More Button */}
        {visibleProjects < filteredAndSortedProjects.length && (
          <div className="portfolio-load-more">
            <button 
              className="btn-secondary load-more-btn"
              onClick={loadMoreProjects}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <div className="loading-spinner-small"></div>
                  Loading...
                </>
              ) : (
                `Load ${Math.min(6, filteredAndSortedProjects.length - visibleProjects)} More Projects`
              )}
            </button>
          </div>
        )}

        {/* No Results */}
        {filteredAndSortedProjects.length === 0 && (
          <div className="portfolio-no-results">
            <div className="no-results-icon">🔍</div>
            <h3>No projects found</h3>
            <p>Try adjusting your filters or search terms to find what you're looking for.</p>
            <button className="btn-primary" onClick={handleClearFilters}>
              Clear All Filters
            </button>
          </div>
        )}
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <PortfolioModal
          project={selectedProject}
          isOpen={isModalOpen}
          onClose={closeModal}
        />
      )}
    </section>
  );
}
