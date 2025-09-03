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
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={heroImage}
            alt="Modern web development blog hero"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-hero opacity-80"></div>
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-4xl mx-auto">
            <Badge variant="secondary" className="mb-6 animate-bounce-in">
              🚀 Welcome to the Future of Web Development
            </Badge>
            
            <h1 className="font-playfair text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 animate-fade-in">
              Crafting 
              <span className="hero-gradient"> Exceptional</span>
              <br />
              Digital Experiences
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed animate-fade-in">
              Discover insights, tutorials, and stories from the world of modern web development. 
              Join thousands of developers learning cutting-edge technologies.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in">
              <Button asChild size="lg" className="btn-gradient group">
                <Link to="/blog">
                  Explore Articles 
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/about">Learn More</Link>
              </Button>
            </div>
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