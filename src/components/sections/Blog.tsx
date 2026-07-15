import { useState } from 'react';
import { blogPosts, BlogPost } from '../../data/posts';
import { AnimatedSection } from '../ui/AnimatedSection';
import ReactMarkdown from 'react-markdown';

export const Blog = () => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  if (selectedPost) {
    return (
      <section className="py-24 px-6 min-h-screen">
        <div className="container-custom">
          <button
            onClick={() => setSelectedPost(null)}
            className="mb-8 inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition"
          >
            <i className="fas fa-arrow-left"></i>
            Volver al blog
          </button>
          <article className="prose dark:prose-invert max-w-none">
            <h1 className="text-3xl font-bold mb-4">{selectedPost.title}</h1>
            <div className="flex gap-4 text-sm text-gray-500 mb-8">
              <span>{new Date(selectedPost.date).toLocaleDateString('es-CL')}</span>
              <span>{selectedPost.readTime} min de lectura</span>
            </div>
            <div className="flex gap-2 mb-8">
              {selectedPost.tags.map(tag => (
                <span key={tag} className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded-md text-xs">
                  {tag}
                </span>
              ))}
            </div>
            <ReactMarkdown>{selectedPost.content}</ReactMarkdown>
          </article>
        </div>
      </section>
    );
  }

  return (
    <section id="blog" className="py-24 px-6 bg-gray-50 dark:bg-gray-900/50">
      <div className="container-custom">
        <AnimatedSection direction="left">
          <div className="mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-4">
              Blog Técnico
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              Compartiendo conocimiento sobre desarrollo de software
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-8">
          {blogPosts.map((post, index) => (
            <AnimatedSection key={post.id} direction="up" delay={index * 0.1}>
              <article 
                onClick={() => setSelectedPost(post)}
                className="cursor-pointer group border border-gray-200 dark:border-gray-800 rounded-lg p-6 hover:border-gray-400 dark:hover:border-gray-600 transition-all"
              >
                <div className="flex gap-2 mb-3">
                  {post.tags.slice(0, 2).map(tag => (
                    <span key={tag} className="text-xs text-gray-500">{tag}</span>
                  ))}
                </div>
                <h3 className="text-xl font-semibold mb-2 group-hover:text-black dark:group-hover:text-white transition">
                  {post.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                  {post.excerpt}
                </p>
                <div className="flex justify-between items-center text-sm text-gray-500">
                  <span>{new Date(post.date).toLocaleDateString('es-CL')}</span>
                  <span>{post.readTime} min de lectura</span>
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};