import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sparkles, ArrowRight, X, ChevronDown } from 'lucide-react';
import { useUserBehavior } from '@/hooks/useUserBehavior';

const recommendationLabels: Record<string, { title: string; description: string }> = {
  '/about': {
    title: 'Learn About Our School',
    description: 'Discover our story, vision, and what makes INPSE special'
  },
  '/contact': {
    title: 'Get in Touch',
    description: 'Schedule a visit or ask us anything'
  },
  '/gallery': {
    title: 'View Our Facilities',
    description: 'See photos of our classrooms, library, and campus'
  },
  '/portal': {
    title: 'Parent Portal',
    description: 'Access student information and manage your account'
  },
  '/news': {
    title: 'Latest News & Events',
    description: 'Stay updated with school achievements and activities'
  }
};

const PersonalizedRecommendations = () => {
  const { getRecommendations, isReturningVisitor } = useUserBehavior();
  const [recommendations, setRecommendations] = useState<string[]>([]);
  const [dismissed, setDismissed] = useState(false);
  const [minimized, setMinimized] = useState(false);

  useEffect(() => {
    if (isReturningVisitor()) {
      setRecommendations(getRecommendations());
    }
  }, [isReturningVisitor, getRecommendations]);

  if (!isReturningVisitor() || dismissed || recommendations.length === 0) {
    return null;
  }

  return (
    <Card className="fixed bottom-6 left-6 w-80 shadow-2xl z-40 border-2 border-blue-200 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5" />
            <h3 className="font-semibold">Recommended for You</h3>
          </div>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMinimized(!minimized)}
              className="h-6 w-6 text-white hover:bg-white/20"
            >
              <ChevronDown className={`h-4 w-4 transition-transform ${minimized ? 'rotate-180' : ''}`} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setDismissed(true)}
              className="h-6 w-6 text-white hover:bg-white/20"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      {!minimized && (
        <CardContent className="p-4 bg-gradient-to-b from-blue-50 to-white">
          <div className="space-y-3">
            {recommendations.slice(0, 2).map((path) => {
              const label = recommendationLabels[path];
              if (!label) return null;
              
              return (
                <Link
                  key={path}
                  to={path}
                  className="block p-3 bg-white rounded-lg hover:bg-blue-50 transition-all hover:shadow-md border border-blue-100"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900 text-sm">{label.title}</h4>
                      <p className="text-xs text-gray-600 mt-1">{label.description}</p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-blue-600 flex-shrink-0 ml-2" />
                  </div>
                </Link>
              );
            })}
          </div>
        </CardContent>
      )}
    </Card>
  );
};

export default PersonalizedRecommendations;
