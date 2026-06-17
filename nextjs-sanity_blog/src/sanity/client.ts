import { createClient } from "next-sanity";

export const client = createClient({
  projectId: "p2dn2wo7",
  dataset: "production",
  apiVersion: "2026-05-15",
  useCdn: false,
});