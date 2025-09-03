import { Link } from "react-router-dom";
import { Users, Target, Award, ArrowRight, Code, Palette, Server, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const About = () => {
  const team = [
    {
      name: "Sarah Chen",
      role: "Lead Developer & Founder",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b412?w=300&h=300&fit=crop&crop=face",
      bio: "Full-stack developer with 8+ years experience in React and TypeScript. Passionate about creating developer-friendly content.",
      expertise: ["React", "TypeScript", "Node.js"]
    },
    {
      name: "Alex Rivera",
      role: "Technical Writer",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
      bio: "Former software engineer turned technical writer. Specializes in making complex concepts accessible to developers of all levels.",
      expertise: ["Technical Writing", "JavaScript", "DevOps"]
    },
    {
      name: "Maya Patel",
      role: "Design Lead",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face",
      bio: "UI/UX designer with a background in development. Creates beautiful, accessible designs that enhance the developer experience.",
      expertise: ["UI/UX Design", "Design Systems", "Accessibility"]
    }
  ];

  const values = [
    {
      icon: Code,
      title: "Quality First",
      description: "Every article is thoroughly researched and tested to ensure accuracy and practical value."
    },
    {
      icon: Users,
      title: "Community Driven",
      description: "We listen to our community and create content that addresses real developer challenges."
    },
    {
      icon: Zap,
      title: "Stay Current",
      description: "We keep up with the latest trends and technologies to bring you cutting-edge insights."
    },
    {
      icon: Target,
      title: "Practical Focus",
      description: "Our tutorials and guides are designed for real-world application, not just theory."
    }
  ];

  const skills = [
    { name: "Frontend Development", level: 95 },
    { name: "Backend Architecture", level: 88 },
    { name: "DevOps & Deployment", level: 82 },
    { name: "Mobile Development", level: 76 },
    { name: "AI & Machine Learning", level: 73 }
  ];

  const timeline = [
    {
      year: "2024",
      title: "Expansion & Growth",
      description: "Reached 25K+ monthly readers and launched premium content series."
    },
    {
      year: "2023",
      title: "Community Building",
      description: "Established our developer community and launched the newsletter."
    },
    {
      year: "2022",
      title: "BlogCraft Launch",
      description: "Founded BlogCraft with the mission to create high-quality developer content."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 lg:py-32 bg-gradient-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6">
              About BlogCraft
            </Badge>
            
            <h1 className="font-playfair text-4xl md:text-6xl font-bold text-foreground mb-6">
              Crafting the Future of 
              <span className="hero-gradient"> Developer Education</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              We're a passionate team of developers, designers, and writers dedicated to creating 
              high-quality content that helps developers stay ahead of the curve.
            </p>
            
            <Button asChild size="lg" className="btn-gradient">
              <Link to="/contact">
                Get in Touch
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                We believe that great developer education should be accessible, practical, and inspiring. 
                Our mission is to bridge the gap between complex technologies and real-world application.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Through in-depth tutorials, thought-provoking articles, and hands-on examples, we help 
                developers build better software and advance their careers.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <p className="text-3xl font-bold text-primary mb-2">150+</p>
                  <p className="text-sm text-muted-foreground">Articles Published</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-primary mb-2">25K+</p>
                  <p className="text-sm text-muted-foreground">Monthly Readers</p>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <Card className="card-hover">
                <CardContent className="p-6 text-center">
                  <Code className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold text-foreground mb-2">Code Quality</h3>
                  <p className="text-sm text-muted-foreground">Every code example is tested and production-ready</p>
                </CardContent>
              </Card>
              <Card className="card-hover mt-8">
                <CardContent className="p-6 text-center">
                  <Palette className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold text-foreground mb-2">Design Excellence</h3>
                  <p className="text-sm text-muted-foreground">Beautiful, accessible interfaces that users love</p>
                </CardContent>
              </Card>
              <Card className="card-hover">
                <CardContent className="p-6 text-center">
                  <Server className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold text-foreground mb-2">Scalable Solutions</h3>
                  <p className="text-sm text-muted-foreground">Architecture patterns for growing applications</p>
                </CardContent>
              </Card>
              <Card className="card-hover mt-8">
                <CardContent className="p-6 text-center">
                  <Zap className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold text-foreground mb-2">Performance First</h3>
                  <p className="text-sm text-muted-foreground">Optimization techniques for lightning-fast apps</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Values
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={value.title} className="text-center card-hover">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">{value.title}</h3>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-4">
                Our Expertise
              </h2>
              <p className="text-lg text-muted-foreground">
                The technologies and disciplines where we excel
              </p>
            </div>

            <div className="space-y-6">
              {skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-foreground">{skill.name}</span>
                    <span className="text-sm text-muted-foreground">{skill.level}%</span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-primary rounded-full transition-all duration-1000"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gradient-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-4">
              Meet Our Team
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The passionate individuals behind BlogCraft
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member) => (
              <Card key={member.name} className="text-center card-hover">
                <CardContent className="p-6">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-24 h-24 rounded-full object-cover mx-auto mb-4"
                  />
                  <h3 className="font-semibold text-foreground mb-1">{member.name}</h3>
                  <p className="text-sm text-primary mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{member.bio}</p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {member.expertise.map((skill) => (
                      <Badge key={skill} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Journey
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Key milestones in our mission to improve developer education
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="space-y-8">
              {timeline.map((item, index) => (
                <div key={item.year} className="flex gap-6 items-start">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">{item.year.slice(-2)}</span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-sm text-primary font-medium">{item.year}</span>
                      <h3 className="font-semibold text-foreground">{item.title}</h3>
                    </div>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-primary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto text-white">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-4">
              Ready to Level Up Your Skills?
            </h2>
            <p className="text-lg opacity-90 mb-8">
              Join thousands of developers who are already learning and growing with BlogCraft. 
              Start your journey today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg" asChild>
                <Link to="/blog">Browse Articles</Link>
              </Button>
              <Button variant="outline" size="lg" className="bg-transparent border-white text-white hover:bg-white hover:text-primary" asChild>
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;