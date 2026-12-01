import { faqs } from "@/lib/site";
import { FaqCols } from "@/components/ui";

export function FaqList() {
  return <FaqCols items={faqs} />;
}
