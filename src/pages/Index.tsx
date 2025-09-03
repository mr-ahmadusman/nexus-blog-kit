import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, TrendingUp, Users, BookOpen, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import BlogCard from "@/components/BlogCard";
import { blogPosts, categories } from "@/data/posts";
import heroImage from "@/assets/hero-blog.jpg";

const Index = () => {
  const [visibleCards, setVisibleCards] = useState<number[]>([]);
  
  const featuredPosts = blogPosts.filter(post => post.featured).slice(0, 3);
  const latestPosts = blogPosts.slice(0, 6);

  useEffect(() => {
    // Animate cards on scroll
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cardIndex = parseInt(entry.target.getAttribute("data-index") || "0");
            setVisibleCards(prev => [...prev, cardIndex]);
          }
        });
      },
      { threshold: 0.1 }
    );

    const cards = document.querySelectorAll(".animate-card");
    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  const stats = [
    { icon: BookOpen, label: "Articles Published", value: "150+" },
    { icon: Users, label: "Monthly Readers", value: "25K+" },
    { icon: TrendingUp, label: "Growth Rate", value: "300%" },
    { icon: Award, label: "Industry Awards", value: "5+" },
  ];

  return (
    <div className="min-h-screen">
      {/* Enhanced Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Dynamic Background */}
        <div className="absolute inset-0">
          <img 
            src={heroImage}
            alt="Modern web development blog hero"
            className="w-full h-full object-cover scale-110 animate-[ken-burns_20s_ease-in-out_infinite]"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-accent/80 to-primary/90"></div>
          <div className="absolute inset-0 bg-black/20"></div>
        </div>

        {/* Floating Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-white/10 rounded-full blur-xl animate-float"></div>
          <div className="absolute top-3/4 right-1/4 w-24 h-24 bg-accent/20 rounded-full blur-lg animate-float-delayed"></div>
          <div className="absolute bottom-1/4 left-1/3 w-40 h-40 bg-primary/10 rounded-full blur-2xl animate-float-slow"></div>
          
          {/* Code Snippets Floating */}
          <div className="absolute top-20 right-10 hidden lg:block animate-code-float">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-4 font-mono text-sm text-white/80">
              <span className="text-accent-light">const</span> <span className="text-white">magic</span> = <span className="text-primary-light">'happening'</span>
            </div>
          </div>
          
          <div className="absolute bottom-32 left-10 hidden lg:block animate-code-float-delayed">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-4 font-mono text-sm text-white/80">
              <span className="text-accent-light">function</span> <span className="text-white">createAwesome</span>()<br/>
              &nbsp;&nbsp;<span className="text-accent-light">return</span> <span className="text-primary-light">'✨'</span>
            </div>
          </div>
        </div>

        {/* Particle Effect */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white/30 rounded-full animate-particles"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 20}s`,
                animationDuration: `${15 + Math.random() * 10}s`
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-5xl mx-auto">
            {/* Animated Badge */}
            <div className="relative mb-8">
              <Badge variant="secondary" className="bg-white/10 text-white border-white/20 backdrop-blur-sm animate-pulse-glow">
                <span className="mr-2">🚀</span>
                Welcome to the Future of Web Development
              </Badge>
            </div>
            
            {/* Main Heading with Staggered Animation */}
            <div className="relative mb-8">
              <h1 className="font-playfair text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-4">
                <span className="inline-block animate-slide-in-left opacity-0" style={{animationDelay: '0.2s', animationFillMode: 'forwards'}}>
                  Crafting
                </span>
                <br />
                <span className="inline-block animate-slide-in-right opacity-0 bg-gradient-to-r from-white via-accent-light to-white bg-clip-text text-transparent" style={{animationDelay: '0.4s', animationFillMode: 'forwards'}}>
                  Exceptional
                </span>
                <br />
                <span className="inline-block animate-slide-in-left opacity-0" style={{animationDelay: '0.6s', animationFillMode: 'forwards'}}>
                  Digital Experiences
                </span>
              </h1>
              
              {/* Glowing underline */}
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-transparent via-white to-transparent opacity-60 animate-glow"></div>
            </div>
            
            {/* Subtitle with Typewriter Effect */}
            <div className="mb-10 animate-fade-in opacity-0" style={{animationDelay: '0.8s', animationFillMode: 'forwards'}}>
              <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
                Discover insights, tutorials, and stories from the world of modern web development.
                <br />
                <span className="text-accent-light font-medium">Join 25,000+ developers learning cutting-edge technologies.</span>
              </p>
            </div>
            
            {/* Enhanced CTAs */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fade-in opacity-0" style={{animationDelay: '1s', animationFillMode: 'forwards'}}>
              <Button asChild size="lg" className="relative group bg-white text-primary hover:bg-white/90 transition-all duration-300 hover:scale-105 hover:shadow-2xl px-8 py-4 text-lg font-semibold">
                <Link to="/blog">
                  <span className="relative z-10">Explore Articles</span>
                  <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-2 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-r from-white to-accent-light opacity-0 group-hover:opacity-20 transition-opacity duration-300 rounded-lg"></div>
                </Link>
              </Button>
              
              <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm px-8 py-4 text-lg font-semibold hover:scale-105 transition-all duration-300" asChild>
                <Link to="/about">Learn More</Link>
              </Button>
            </div>

            {/* Social Proof */}
            <div className="mt-16 animate-fade-in opacity-0" style={{animationDelay: '1.2s', animationFillMode: 'forwards'}}>
              <p className="text-white/60 text-sm mb-4">Trusted by developers at</p>
              <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
                <div className="text-white/80 font-semibold">Google</div>
                <div className="text-white/80 font-semibold">Microsoft</div>
                <div className="text-white/80 font-semibold">Netflix</div>
                <div className="text-white/80 font-semibold">Spotify</div>
                <div className="text-white/80 font-semibold">Airbnb</div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-scroll-indicator"></div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="text-center animate-card" data-index={index}>
                  <div className={`inline-flex items-center justify-center w-12 h-12 bg-gradient-primary rounded-lg mb-4 ${
                    visibleCards.includes(index) ? "animate-bounce-in" : "opacity-0"
                  }`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <div className={`transition-all duration-700 delay-${index * 100} ${
                    visibleCards.includes(index) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}>
                    <p className="text-2xl md:text-3xl font-bold text-foreground mb-1">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-4">
              Featured Articles
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Handpicked content covering the latest trends and best practices in web development
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {featuredPosts.map((post, index) => (
              <div key={post.id} className="animate-card" data-index={index + 4}>
                <div className={`transition-all duration-700 delay-${index * 200} ${
                  visibleCards.includes(index + 4) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}>
                  <BlogCard post={post} featured={index === 0} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-gradient-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-4">
              Explore Categories
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Dive deep into specific topics that interest you most
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.slice(1).map((category, index) => {
              const categoryPosts = blogPosts.filter(post => post.category === category);
              return (
                <Card key={category} className="group card-hover animate-card" data-index={index + 10}>
                  <CardContent className="p-6 text-center">
                    <div className={`transition-all duration-700 delay-${index * 100} ${
                      visibleCards.includes(index + 10) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                    }`}>
                      <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                        <span className="text-white font-bold text-xl">{category.charAt(0)}</span>
                      </div>
                      <h3 className="font-semibold text-foreground mb-2">{category}</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        {categoryPosts.length} articles
                      </p>
                      <Button variant="outline" size="sm" asChild className="group-hover:bg-primary group-hover:text-white transition-colors">
                        <Link to={`/blog?category=${category}`}>
                          Explore
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Latest Articles */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-4">
                Latest Articles
              </h2>
              <p className="text-lg text-muted-foreground">
                Fresh insights and tutorials from our community
              </p>
            </div>
            <Button variant="outline" asChild>
              <Link to="/blog">View All</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {latestPosts.map((post, index) => (
              <div key={post.id} className="animate-card" data-index={index + 20}>
                <div className={`transition-all duration-700 delay-${index * 100} ${
                  visibleCards.includes(index + 20) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}>
                  <BlogCard post={post} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 bg-gradient-primary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto text-white">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-4">
              Stay in the Loop
            </h2>
            <p className="text-lg opacity-90 mb-8">
              Get the latest articles, tutorials, and insights delivered straight to your inbox. 
              Join our community of passionate developers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg text-foreground bg-white/90 backdrop-blur-sm border-0 focus:outline-none focus:ring-2 focus:ring-white/50"
              />
              <Button variant="secondary" size="lg" className="bg-white text-primary hover:bg-white/90">
                Subscribe
              </Button>
            </div>
            <p className="text-sm opacity-70 mt-4">
              No spam, unsubscribe anytime. We respect your privacy.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;