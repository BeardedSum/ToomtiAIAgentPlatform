'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Search, Filter, Bot, Star, Users, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { apiClient } from '@/lib/api-client';
import { formatCurrency } from '@/lib/utils';

interface Agent {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  icon?: string;
  coverImage?: string;
  pricingModel: string;
  pricePerUse?: number;
  subscriptionPrice?: number;
  totalDeployments: number;
  averageRating?: number;
  totalReviews: number;
  isVerified: boolean;
  isFeatured: boolean;
  creator: {
    firstName: string;
    lastName: string;
    company?: string;
  };
}

const CATEGORIES = [
  { value: 'ALL', label: 'All Categories' },
  { value: 'AGRICULTURE', label: 'Agriculture' },
  { value: 'FINANCE', label: 'Finance' },
  { value: 'HEALTHCARE', label: 'Healthcare' },
  { value: 'EDUCATION', label: 'Education' },
  { value: 'AUTOMOTIVE', label: 'Automotive' },
  { value: 'RETAIL', label: 'Retail' },
  { value: 'LOGISTICS', label: 'Logistics' },
  { value: 'HOSPITALITY', label: 'Hospitality' },
];

export default function MarketplacePage() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('ALL');
  const [sort, setSort] = useState('created');

  useEffect(() => {
    loadAgents();
  }, [category, sort]);

  const loadAgents = async () => {
    setIsLoading(true);
    try {
      const params: any = {
        sort,
        order: 'desc',
        limit: 50,
      };

      if (category !== 'ALL') {
        params.category = category;
      }

      const response = await apiClient.listAgents(params);
      setAgents(response.data.agents || []);
    } catch (error) {
      console.error('Failed to load agents:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredAgents = agents.filter((agent) =>
    agent.name.toLowerCase().includes(search.toLowerCase()) ||
    agent.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Bot className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">Toomti</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/marketplace" className="text-sm font-medium text-primary">
              Marketplace
            </Link>
            <Link href="/dashboard" className="text-sm font-medium hover:text-primary">
              Dashboard
            </Link>
            <Link href="/docs" className="text-sm font-medium hover:text-primary">
              Docs
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/auth/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link href="/auth/register">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="container py-8">
        {/* Hero Section */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold mb-4">AI Agent Marketplace</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover and deploy AI agents tailored for African businesses across all sectors
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search agents..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Category Filter */}
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="flex h-9 rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring w-full md:w-48"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>

            {/* Sort */}
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="flex h-9 rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring w-full md:w-48"
            >
              <option value="created">Newest</option>
              <option value="rating">Highest Rated</option>
              <option value="deployments">Most Popular</option>
              <option value="price">Price</option>
            </select>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6 text-sm text-muted-foreground">
          Showing {filteredAgents.length} agents
          {category !== 'ALL' && ` in ${CATEGORIES.find(c => c.value === category)?.label}`}
        </div>

        {/* Agent Grid */}
        {isLoading ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardHeader>
                  <div className="h-4 bg-muted rounded w-3/4 mb-2" />
                  <div className="h-3 bg-muted rounded w-full" />
                </CardHeader>
                <CardContent>
                  <div className="h-20 bg-muted rounded" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : filteredAgents.length === 0 ? (
          <div className="text-center py-12">
            <Bot className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">No agents found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search or filters
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredAgents.map((agent) => (
              <Link key={agent.id} href={`/marketplace/${agent.slug}`}>
                <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                          <Bot className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{agent.name}</CardTitle>
                          <p className="text-xs text-muted-foreground">
                            by {agent.creator.firstName} {agent.creator.lastName}
                          </p>
                        </div>
                      </div>
                      {agent.isVerified && (
                        <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                          Verified
                        </span>
                      )}
                    </div>
                    <CardDescription className="line-clamp-2">
                      {agent.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        {agent.averageRating ? (
                          <>
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span>{agent.averageRating.toFixed(1)}</span>
                            <span>({agent.totalReviews})</span>
                          </>
                        ) : (
                          <span>No reviews yet</span>
                        )}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        <span>{agent.totalDeployments}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t">
                      <div>
                        {agent.pricingModel === 'FREE' ? (
                          <span className="text-lg font-bold text-green-600">Free</span>
                        ) : agent.pricingModel === 'SUBSCRIPTION' ? (
                          <div>
                            <span className="text-lg font-bold">
                              {formatCurrency(agent.subscriptionPrice || 0)}
                            </span>
                            <span className="text-sm text-muted-foreground">/month</span>
                          </div>
                        ) : (
                          <div>
                            <span className="text-lg font-bold">
                              {formatCurrency(agent.pricePerUse || 0)}
                            </span>
                            <span className="text-sm text-muted-foreground">/use</span>
                          </div>
                        )}
                      </div>
                      <Button size="sm" variant="ghost">
                        View <ArrowRight className="ml-1 h-3 w-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
