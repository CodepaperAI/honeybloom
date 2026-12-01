import { menuGroups, offerFor } from "@/lib/site";
import { PriceList, PriceNote } from "@/components/ui";

// The complete menu: one numbered price list per group, three columns on desktop.
// A line with an active offer shows the offer price and its regular price.
export function PricingMenu() {
  return (
    <>
      <div className="price-cols price-cols--3">
        {menuGroups.map((group) => (
          <div key={group.title}>
            <h3 className="price-group__title" data-reveal="">
              {group.title}
            </h3>
            <PriceList
              rows={group.items.map(([name, price]) => {
                const o = offerFor(group.title, name);
                return o ? { name, price: o.price, meta: `${o.badge} offer, regular ${o.was}` } : { name, price };
              })}
            />
          </div>
        ))}
      </div>
      <div className="price-foot">
        <PriceNote />
      </div>
    </>
  );
}
