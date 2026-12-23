import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site-chrome";
import { Home } from "@/components/home";
import { homeHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => homeHead("Phoenix Remodel | Commercial Remodeling Contractors in Phoenix, AZ"),
  component: () => (
    <Layout>
      <Home />
    </Layout>
  ),
});
