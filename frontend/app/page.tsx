import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Bot, Globe, Zap, Shield, TrendingUp, Users } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Bot className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">Toomti</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="#features" className="text-sm font-medium hover:text-primary">
              Features
            </Link>
            <Link href="#how-it-works" className="text-sm font-medium hover:text-primary">
              How It Works
            </Link>
            <Link href="#sectors" className="text-sm font-medium hover:text-primary">
              Sectors
            </Link>
            <Link href="/marketplace" className="text-sm font-medium hover:text-primary">
              Marketplace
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

      {/* Hero Section */}
      <section className="container flex flex-col items-center gap-8 py-20 md:py-32">
        <div className="flex max-w-[980px] flex-col items-center gap-4 text-center">
          <h1 className="text-4xl font-bold leading-tight tracking-tighter md:text-6xl lg:text-7xl">
            AI Agents Built for
            <span className="bg-gradient-to-r from-primary to-green-600 bg-clip-text text-transparent">
              {' '}
              African Markets
            </span>
          </h1>
          <p className="max-w-[700px] text-lg text-muted-foreground sm:text-xl">
            Empower your business with intelligent AI agents. Automate customer
            engagement, streamline operations, and scale effortlessly across finance,
            agriculture, healthcare, and more.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link href="/auth/register">
              <Button size="lg" className="gap-2">
                Start Building Free <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/marketplace">
              <Button size="lg" variant="outline">
                Explore Marketplace
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-12 grid w-full max-w-5xl grid-cols-2 gap-8 md:grid-cols-4">
          <div className="flex flex-col items-center">
            <div className="text-4xl font-bold text-primary">500+</div>
            <div className="text-sm text-muted-foreground">Active Agents</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-4xl font-bold text-primary">10K+</div>
            <div className="text-sm text-muted-foreground">Businesses Served</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-4xl font-bold text-primary">15</div>
            <div className="text-sm text-muted-foreground">African Countries</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-4xl font-bold text-primary">99.9%</div>
            <div className="text-sm text-muted-foreground">Uptime</div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="border-t bg-muted/50 py-20">
        <div className="container">
          <div className="mx-auto mb-16 max-w-[700px] text-center">
            <h2 className="text-3xl font-bold md:text-4xl">
              Everything You Need to Build AI Agents
            </h2>
            <p className="mt-4 text-muted-foreground">
              From ideation to deployment, we provide all the tools to create powerful
              AI agents for your business.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <FeatureCard
              icon={<Zap className="h-10 w-10 text-primary" />}
              title="No-Code Builder"
              description="Create sophisticated AI agents without writing a single line of code. Our visual builder makes it easy."
            />
            <FeatureCard
              icon={<Globe className="h-10 w-10 text-primary" />}
              title="Multi-Channel Integration"
              description="Deploy agents across WhatsApp, SMS, web, email, and more. Reach customers where they are."
            />
            <FeatureCard
              icon={<Shield className="h-10 w-10 text-primary" />}
              title="Enterprise Security"
              description="Bank-level encryption, GDPR compliance, and secure data handling. Your data is safe with us."
            />
            <FeatureCard
              icon={<TrendingUp className="h-10 w-10 text-primary" />}
              title="Real-Time Analytics"
              description="Track performance, user engagement, and ROI with comprehensive analytics dashboards."
            />
            <FeatureCard
              icon={<Users className="h-10 w-10 text-primary" />}
              title="Local Market Focus"
              description="Agents optimized for African languages, payment methods, and business contexts."
            />
            <FeatureCard
              icon={<Bot className="h-10 w-10 text-primary" />}
              title="AI-Powered Intelligence"
              description="Built on Claude, the most advanced AI model for natural conversations and task automation."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t py-20">
        <div className="container">
          <div className="mx-auto max-w-[700px] text-center">
            <h2 className="text-3xl font-bold md:text-4xl">
              Ready to Transform Your Business?
            </h2>
            <p className="mt-4 text-muted-foreground">
              Join thousands of African businesses using AI to scale operations and
              improve customer engagement.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link href="/auth/register">
                <Button size="lg" className="gap-2">
                  Get Started Free <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline">
                  Talk to Sales
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12">
        <div className="container">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Bot className="h-6 w-6 text-primary" />
                <span className="text-lg font-bold">Toomti</span>
              </div>
              <p className="text-sm text-muted-foreground">
                AI Agent Platform for Africa
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Product</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/marketplace" className="text-muted-foreground hover:text-foreground">
                    Marketplace
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="text-muted-foreground hover:text-foreground">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="/docs" className="text-muted-foreground hover:text-foreground">
                    Documentation
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Company</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/about" className="text-muted-foreground hover:text-foreground">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-muted-foreground hover:text-foreground">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/careers" className="text-muted-foreground hover:text-foreground">
                    Careers
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Legal</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/privacy" className="text-muted-foreground hover:text-foreground">
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="text-muted-foreground hover:text-foreground">
                    Terms
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
            © 2024 Toomti. Built with ❤️ for Africa.
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col gap-4 rounded-lg border bg-card p-6">
      <div>{icon}</div>
      <div>
        <h3 className="text-xl font-semibold">{title}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}
