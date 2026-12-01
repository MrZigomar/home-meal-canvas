import { Check } from "lucide-react";
import { sendCapiEvent } from "../utils/capi";

const plans = [
  {
    name: "Découverte",
    price: "100",
    desc: "Idéal pour découvrir",
    features: ["3 repas pour 4 personnes", "Menu composé par mes soins", "Rangement cuisine"],
    popular: false,
  },
  {
    name: "Gain de temps",
    price: "130",
    desc: "Pour alléger sa semaine",
    features: ["3 repas pour 2 à 4 personnes", "Menu au choix", "Rangement cuisine"],
    popular: true,
  },
  {
    name: "Sérénité",
    price: "180",
    desc: "Pour bien remplir son frigo",
    features: ["5 repas pour 2 à 4 personnes", "Menu au choix", "Rangement cuisine"],
    popular: false,
  },
];

export const planOptions = [
  {
    name: "Forfait courses",
    price: "50",
    suffix: "€ + débours",
    desc: "Je sélectionne et achète les ingrédients de vos menus. Éligible au crédit d'impôt, les débours (prix des denrées) sont facturés en sus.",
  },
  {
    name: "Plus de 4 portions",
    price: "+20",
    suffix: "€",
    desc: "Forfait appliqué lorsque vous souhaitez plus de 4 portions par plat.",
  },
];

const PricingSection = () => {
  return (
    <section id="tarifs" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm tracking-[0.3em] uppercase text-accent mb-3 font-body">Tarifs</p>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-foreground mb-6">
            Mes formules
          </h2>
          <p className="font-body text-muted-foreground max-w-xl mx-auto text-lg">
            Des formules claires, adaptées à tous les besoins. Prix par session de batchcooking.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-lg p-8 flex flex-col ${
                plan.popular
                  ? "bg-primary text-primary-foreground ring-2 ring-primary scale-105"
                  : "bg-card border border-border"
              }`}
            >
              {plan.popular && (
                <span className="text-xs tracking-widest uppercase font-body font-bold mb-4 text-primary-foreground/80">
                  ★ Populaire
                </span>
              )}
              <h3 className="font-display text-2xl font-semibold">{plan.name}</h3>
              <p className={`font-body text-sm mt-1 ${plan.popular ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                {plan.desc}
              </p>
              <div className="my-6">
                <span className="font-display text-5xl font-bold">{plan.price}</span>
                <span className={`font-body text-sm ml-1 ${plan.popular ? "text-primary-foreground/70" : "text-muted-foreground"}`}>€ / session avant réduction d'impôts</span>
              </div>
              <ul className="space-y-3 flex-1 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm font-body">
                    <Check className={`w-4 h-4 mt-0.5 shrink-0 ${plan.popular ? "text-primary-foreground" : "text-primary"}`} />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="https://forms.gle/Q3fgtHx1hjQD2bLN8"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sendCapiEvent("Lead")}
                className={`block w-full text-center py-3 px-6 rounded-sm text-sm font-body tracking-widest uppercase transition-colors ${
                  plan.popular
                    ? "bg-accent text-accent-foreground hover:opacity-90"
                   : "bg-primary text-primary-foreground hover:opacity-90"
                }`}
              >
                Réserver
              </a>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <p className="text-center text-sm tracking-[0.3em] uppercase text-accent mb-3 font-body">
            En supplément
          </p>
          <h3 className="text-center font-display text-2xl md:text-3xl font-semibold text-foreground mb-8">
            Les options
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {planOptions.map((option) => (
              <div
                key={option.name}
                className="rounded-lg p-6 bg-card border border-border flex items-start gap-5"
              >
                <div className="shrink-0 whitespace-nowrap">
                  <span className="font-display text-2xl font-bold text-primary">
                    {option.price}
                  </span>
                  <span className="font-body text-sm text-muted-foreground ml-1">
                    {option.suffix}
                  </span>
                </div>
                <div className="border-l border-border pl-5">
                  <h4 className="font-display text-xl font-semibold text-foreground">
                    {option.name}
                  </h4>
                  <p className="font-body text-sm text-muted-foreground mt-1">{option.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center font-body text-xs text-muted-foreground mt-6">
            Options facturées en supplément de la session de batchcooking.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
