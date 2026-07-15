import { useState, useEffect } from 'react';

interface GitHubData {
  public_repos: number;
  followers: number;
  following: number;
  total_stars: number;
  top_languages: Record<string, number>;
}

export const GitHubStats = () => {
  const [stats, setStats] = useState<GitHubData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGitHubData = async () => {
      try {
        // Datos del usuario
        const userRes = await fetch('https://api.github.com/users/eduardonovoab');
        const userData = await userRes.json();
        
        // Repositorios del usuario
        const reposRes = await fetch('https://api.github.com/users/eduardonovoab/repos?per_page=100');
        const reposData = await reposRes.json();
        
        // Calcular estrellas totales
        const totalStars = reposData.reduce((acc: number, repo: any) => acc + repo.stargazers_count, 0);
        
        // Calcular lenguajes más usados
        const languages: Record<string, number> = {};
        reposData.forEach((repo: any) => {
          if (repo.language) {
            languages[repo.language] = (languages[repo.language] || 0) + 1;
          }
        });
        
        // Top 5 lenguajes
        const topLanguages = Object.entries(languages)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 5);
        
        setStats({
          public_repos: userData.public_repos,
          followers: userData.followers,
          following: userData.following,
          total_stars: totalStars,
          top_languages: Object.fromEntries(topLanguages)
        });
      } catch (error) {
        console.error('Error fetching GitHub data, using fallback stats:', error);
        setStats({
          public_repos: 18,
          followers: 12,
          following: 15,
          total_stars: 5,
          top_languages: {
            'TypeScript': 8,
            'React': 6,
            'JavaScript': 4,
            'CSS': 2
          }
        });
      } finally {
        setLoading(false);
      }
    };
    
    fetchGitHubData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center p-8">
        <i className="fas fa-spinner fa-spin text-2xl text-gray-400"></i>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      <div className="text-center p-4 border border-gray-200 dark:border-gray-800 rounded-lg">
        <i className="fab fa-github text-2xl mb-2 block"></i>
        <div className="text-2xl font-bold">{stats?.public_repos}</div>
        <div className="text-sm text-gray-500">Repositorios</div>
      </div>
      
      <div className="text-center p-4 border border-gray-200 dark:border-gray-800 rounded-lg">
        <i className="fas fa-users text-2xl mb-2 block"></i>
        <div className="text-2xl font-bold">{stats?.followers}</div>
        <div className="text-sm text-gray-500">Seguidores</div>
      </div>
      
      <div className="text-center p-4 border border-gray-200 dark:border-gray-800 rounded-lg">
        <i className="fas fa-star text-2xl mb-2 block text-yellow-500"></i>
        <div className="text-2xl font-bold">{stats?.total_stars}</div>
        <div className="text-sm text-gray-500">Estrellas totales</div>
      </div>
      
      <div className="text-center p-4 border border-gray-200 dark:border-gray-800 rounded-lg">
        <i className="fas fa-code text-2xl mb-2 block"></i>
        <div className="text-2xl font-bold">{Object.keys(stats?.top_languages || {}).length}</div>
        <div className="text-sm text-gray-500">Lenguajes</div>
      </div>

      {/* Top lenguajes */}
      <div className="col-span-2 md:col-span-4 mt-4">
        <h4 className="text-sm font-medium mb-3 text-center">Lenguajes más usados</h4>
        <div className="flex flex-wrap justify-center gap-3">
          {Object.entries(stats?.top_languages || {}).map(([lang, count]) => (
            <span key={lang} className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-sm">
              {lang}: {count} repos
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};