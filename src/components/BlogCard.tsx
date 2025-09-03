import { Link } from "react-router-dom";
import { Calendar, Clock, User } from "lucide-react";
import { BlogPost } from "@/data/posts";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface BlogCardProps {
  post: BlogPost;
  featured?: boolean;
}

const BlogCard = ({ post, featured = false }: BlogCardProps) => {
  const formattedDate = new Date(post.publishedAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <Card className={`group card-hover overflow-hidden ${featured ? "md:col-span-2" : ""}`}>
      <div className={`flex flex-col ${featured ? "md:flex-row" : ""}`}>
        {/* Image */}
        <div className={`relative overflow-hidden ${featured ? "md:w-1/2" : ""}`}>
          <Link to={`/post/${post.slug}`}>
            <img
              src={post.coverImage}
              alt={post.title}
              className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                featured ? "h-48 md:h-full" : "h-48"
              }`}
              loading="lazy"
            />
          </Link>
          <div className="absolute top-4 left-4">
            <Badge variant="secondary" className="bg-background/90 backdrop-blur-sm">
              {post.category}
            </Badge>
          </div>
        </div>

        {/* Content */}
        <CardContent className={`p-6 flex-1 ${featured ? "md:w-1/2" : ""}`}>
          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
            <div className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              <span>{formattedDate}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              <span>{post.readTime} min read</span>
            </div>
          </div>

          <Link to={`/post/${post.slug}`} className="block group">
            <h3 className={`font-playfair font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2 ${
              featured ? "text-xl md:text-2xl mb-3" : "text-lg mb-2"
            }`}>
              {post.title}
            </h3>
          </Link>

          <p className={`text-muted-foreground line-clamp-2 ${featured ? "text-base mb-4" : "text-sm mb-3"}`}>
            {post.excerpt}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
            {post.tags.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{post.tags.length - 3}
              </Badge>
            )}
          </div>

          {/* Author */}
          <div className="flex items-center gap-3 pt-3 border-t border-border">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              className="w-8 h-8 rounded-full object-cover"
            />
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <User className="h-3 w-3" />
              <span>{post.author.name}</span>
            </div>
          </div>
        </CardContent>
      </div>
    </Card>
  );
};

export default BlogCard;