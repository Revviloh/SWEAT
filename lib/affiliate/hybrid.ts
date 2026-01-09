import { fetchAmazon } from "@/lib/affiliate/providers/amazon";
import { fetchAwin } from "@/lib/affiliate/providers/awin";
import { fetchImpact } from "@/lib/affiliate/providers/impact";
import { fetchShareASale } from "@/lib/affiliate/providers/shareasale";

export async function fetchHybrid(category: string) {
  const [amz, awin, imp, sas] = await Promise.all([fetchAmazon(category), fetchAwin(category), fetchImpact(category), fetchShareASale(category)]);
  return [...amz, ...awin, ...imp, ...sas];
}
