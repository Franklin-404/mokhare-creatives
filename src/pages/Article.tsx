import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, User, ArrowLeft, Share2 } from 'lucide-react';
import { getPostBySlug, getRelatedPosts } from '@/data/blogPosts';
import NotFound from './NotFound';

const Article = () => {
  const { slug } = useParams();
  
  // Get the article by slug
  const article = slug ? getPostBySlug(slug) : undefined;
  const relatedArticles = slug ? getRelatedPosts(slug, 3) : [];

  useEffect(() => {
    if (article) {
      document.title = `${article.title} - Mokhare Creatives`;
      
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) {
        metaDescription.setAttribute('content', article.excerpt);
      }
    }
  }, [article]);

  // If no article found, show 404
  if (!article) {
    return <NotFound />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main>
        {/* Article Header */}
        <section className="pt-24 pb-16 bg-gradient-to-b from-muted to-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <Link to="/blog" className="inline-flex items-center text-emerald hover:text-emerald-dark mb-6">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Articles
              </Link>
              
              <div className="mb-6">
                <Badge className="mb-4">{article.category}</Badge>
                <h1 className="text-4xl md:text-6xl font-bold text-ink mb-6">
                  {article.title}
                </h1>
                
                <div className="flex items-center gap-6 text-muted-foreground mb-8">
                  <div className="flex items-center">
                    <User className="w-4 h-4 mr-2" />
                    {article.author}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    {new Date(article.date).toLocaleDateString()}
                  </div>
                  <span>{article.readTime}</span>
                </div>
              </div>

              {/* Featured Image */}
              <div className="mb-12">
                <img 
                  src={article.image}
                  alt={article.title}
                  className="w-full h-64 md:h-96 object-cover rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Article Content */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
                {/* Main Content */}
                <div className="lg:col-span-3">
                  <div 
                    className="prose prose-lg max-w-none text-muted-foreground leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: article.contentHtml }}
                  />
                  
                  {/* Article CTA */}
                  <Card className="mt-12 bg-emerald text-white">
                    <CardContent className="p-8 text-center">
                      <h3 className="text-2xl font-bold mb-4">
                        Ready to Improve Your Lodge's Marketing?
                      </h3>
                      <p className="mb-6 text-white/90">
                        Get expert help with social media, websites, and photography from hospitality marketing specialists.
                      </p>
                      <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a href="https://wa.me/27694922082?text=Hi%20Mokhare%20Creatives!%20I'm%20interested%20in%20your%20hospitality%20marketing%20services.%20Could%20we%20schedule%20a%20consultation?" target="_blank" rel="noopener noreferrer">
                          <Button size="lg" variant="secondary" className="bg-white text-emerald hover:bg-white/90">
                            Get Expert Help
                          </Button>
                        </a>
                        <a href="tel:+27694922082">
                          <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                            Schedule a Call
                          </Button>
                        </a>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Sidebar */}
                <div className="lg:col-span-1">
                  <div className="sticky top-24">
                    {/* Share */}
                    <Card className="mb-6">
                      <CardContent className="p-6">
                        <h4 className="font-semibold mb-4 flex items-center">
                          <Share2 className="w-4 h-4 mr-2" />
                          Share Article
                        </h4>
                        <Button variant="outline" size="sm" className="w-full">
                          Copy Link
                        </Button>
                      </CardContent>
                    </Card>

                    {/* Related Articles */}
                    <Card>
                      <CardContent className="p-6">
                        <h4 className="font-semibold mb-4">Related Articles</h4>
                        <div className="space-y-4">
                          {relatedArticles.map((related, index) => (
                            <div key={index} className="border-b pb-4 last:border-b-0 last:pb-0">
                              <Link to={`/article/${related.slug}`} className="block hover:text-emerald">
                                <h5 className="font-medium mb-2 text-sm leading-tight">
                                  {related.title}
                                </h5>
                                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                  <Badge variant="secondary" className="text-xs py-0 px-2">
                                    {related.category}
                                  </Badge>
                                  <span>{related.readTime}</span>
                                </div>
                              </Link>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Article;