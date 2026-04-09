const StatsSection = () => {
  const stats = [
    {
      value: '8+ yrs',
      label: 'partnership with Fumani Lodge',
      description: 'Long-term relationships that deliver sustained growth and results'
    },
    {
      value: '+15.4k',
      label: 'social media followers grown',
      description: 'Strategic campaigns and partnerships that build authentic audiences'
    },
    {
      value: '<2.0s',
      label: 'load speed on new sites',
      description: 'Lightning-fast websites built for performance and SEO'
    },
    {
      value: 'Top 3',
      label: 'for target local keywords',
      description: 'SEO strategies that get you found by your ideal guests'
    },
  ];

  return (
    <section className="py-16 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-section-title">Results that matter</h2>
          <p className="text-subtitle max-w-2xl mx-auto">
            We don't just build beautiful websites – we create marketing systems that drive real business growth for hospitality brands.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="card-stats text-center group">
              <div className="text-4xl md:text-5xl font-bold text-emerald mb-2 group-hover:scale-105 transition-transform duration-300">
                {stat.value}
              </div>
              <div className="text-lg font-semibold text-ink mb-2">
                {stat.label}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;