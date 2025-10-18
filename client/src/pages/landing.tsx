import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Package, TrendingUp, Brain, BarChart3, Shield, Zap } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
          <div className="text-center">
            <div className="mb-8 flex justify-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                <Package className="h-12 w-12" />
              </div>
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl mb-6">
              SmartStock
            </h1>
            <p className="text-xl text-muted-foreground mb-4">
              AI-Powered Inventory Management
            </p>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground mb-8">
              Streamline your inventory operations with intelligent insights, demand forecasting,
              and automated reorder suggestions. Built for businesses that want to stay ahead.
            </p>
            <div className="flex items-center justify-center gap-4">
              <Button
                size="lg"
                onClick={() => (window.location.href = "/api/login")}
                data-testid="button-login"
              >
                Get Started
              </Button>
              <Button variant="outline" size="lg" data-testid="button-learn-more">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground mb-4">
            Everything you need to manage inventory
          </h2>
          <p className="text-lg text-muted-foreground">
            Powerful features designed for modern businesses
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card className="p-6">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-chart-1/10 text-chart-1">
              <Brain className="h-6 w-6" />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-card-foreground">AI Assistant</h3>
            <p className="text-sm text-muted-foreground">
              Natural language queries to find products, analyze trends, and get instant insights
              about your inventory.
            </p>
          </Card>
          <Card className="p-6">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-chart-2/10 text-chart-2">
              <TrendingUp className="h-6 w-6" />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-card-foreground">Demand Forecasting</h3>
            <p className="text-sm text-muted-foreground">
              Predict future demand based on historical data and seasonal patterns to optimize
              stock levels.
            </p>
          </Card>
          <Card className="p-6">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-chart-3/10 text-chart-3">
              <BarChart3 className="h-6 w-6" />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-card-foreground">Real-time Analytics</h3>
            <p className="text-sm text-muted-foreground">
              Visualize stock levels, sales trends, and product performance with interactive
              charts and dashboards.
            </p>
          </Card>
          <Card className="p-6">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-chart-4/10 text-chart-4">
              <Zap className="h-6 w-6" />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-card-foreground">Smart Alerts</h3>
            <p className="text-sm text-muted-foreground">
              Get notified when products fall below reorder levels and receive AI-powered restock
              suggestions.
            </p>
          </Card>
          <Card className="p-6">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-chart-5/10 text-chart-5">
              <Package className="h-6 w-6" />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-card-foreground">Complete Management</h3>
            <p className="text-sm text-muted-foreground">
              Manage products, suppliers, purchase orders, and sales all in one unified platform.
            </p>
          </Card>
          <Card className="p-6">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Shield className="h-6 w-6" />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-card-foreground">Role-Based Access</h3>
            <p className="text-sm text-muted-foreground">
              Control who can access what with admin, manager, and staff roles to keep your data
              secure.
            </p>
          </Card>
        </div>
      </div>

      {/* CTA Section */}
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <Card className="p-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-card-foreground mb-4">
            Ready to optimize your inventory?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join businesses using AI to make smarter inventory decisions.
          </p>
          <Button
            size="lg"
            onClick={() => (window.location.href = "/api/login")}
            data-testid="button-cta-login"
          >
            Start Managing Smarter
          </Button>
        </Card>
      </div>
    </div>
  );
}
