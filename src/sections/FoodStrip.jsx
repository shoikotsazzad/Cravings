// Full-bleed decorative image strip between InfoBar and About.
// Uses banner.png as a food visual divider.
export default function FoodStrip() {
  return (
    <div className="w-full h-48 md:h-64 overflow-hidden">
      <img
        src="/Banner.jpg"
        alt="Cravings food illustration"
        className="w-full h-full object-cover object-center"
      />
    </div>
  );
}
