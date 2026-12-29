import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { navegacao, navEstudante, paginas } from "@/content/site";
import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("gives every menu item a page of its own", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const destinos = [...navegacao, ...navEstudante, ...paginas].map((item) => item.destino);

    expect(destinos).toHaveLength(20);
    for (const destino of destinos) {
      expect(destino.startsWith("/")).toBe(true);
      expect(router.matchRoutes(destino).at(-1)?.routeId, destino).not.toBe(rootRouteId);
    }
  });

  it("opens an individual page for a teacher", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    expect(router.matchRoutes("/professores/docente-1").at(-1)?.routeId).toBe("/professores/$id");
  });
});
