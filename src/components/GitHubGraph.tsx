import { useEffect, useState } from "react";
import { Github } from "lucide-react";

const GitHubGraph = ({ username }: { username: string }) => {
  const [contributions, setContributions] = useState<
    Array<{ date: string; count: number }>
  >([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchGitHubContributions = async () => {
      try {
        // Fetch user's public contribution data
        const response = await fetch(
          `https://api.github.com/users/${username}`
        );
        if (!response.ok) {
          throw new Error("Failed to fetch GitHub data");
        }

        // Note: GitHub doesn't provide a public API for contribution graph data
        // We'll display a link to their profile and some stats instead
        setLoading(false);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch GitHub data"
        );
        setLoading(false);
      }
    };

    fetchGitHubContributions();
  }, [username]);

  if (loading) {
    return (
      <div className="glass-card p-6 sm:p-8 animate-pulse">
        <div className="h-32 bg-primary/20 rounded-lg"></div>
      </div>
    );
  }

  return (
    <div className="glass-card p-6 sm:p-8">
      <div className="flex items-center gap-3 mb-6">
        <Github className="w-6 h-6 text-primary" />
        <h3 className="text-2xl font-bold text-primary">GitHub Profile</h3>
      </div>

      {error ? (
        <div className="text-muted-foreground mb-4">
          Unable to load GitHub data. Visit my profile directly:
        </div>
      ) : (
        <div className="text-sm text-muted-foreground mb-6">
          <p>
            Check out my GitHub profile to see my contribution graph and all my
            public projects.
          </p>
        </div>
      )}

      <a
        href={`https://github.com/${username}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/40 hover:border-primary/70 hover:bg-gradient-to-r hover:from-primary/30 hover:to-accent/30 transition-all duration-300 font-semibold text-foreground hover:text-primary"
      >
        <Github className="w-5 h-5" />
        Visit GitHub Profile
      </a>

      {/* GitHub Contribution Calendar Embed */}
      <div className="mt-8">
        <p className="text-xs text-muted-foreground mb-4">
          GitHub contribution calendar:
        </p>
        <iframe
          src={`https://github-contributions-api.jogruber.at/v4/${username}?type=svg`}
          width="100%"
          height="auto"
          frameBorder="0"
          className="rounded-lg bg-muted p-4"
        ></iframe>
      </div>
    </div>
  );
};

export default GitHubGraph;
