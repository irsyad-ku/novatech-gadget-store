import { ShieldCheck, Truck, BadgeDollarSign, Lock } from 'lucide-react';

const features = [
  {
    name: 'Original Products',
    description: 'We guarantee 100% original products from trusted brands.',
    icon: <ShieldCheck size={36} className="text-blue-500" />
  },
  {
    name: 'Fast Delivery',
    description: 'Get your gadgets delivered to your doorstep in no time.',
    icon: <Truck size={36} className="text-blue-500" />
  },
  {
    name: 'Best Prices',
    description: 'We offer competitive prices on all our products.',
    icon: <BadgeDollarSign size={36} className="text-blue-500" />
  },
  {
    name: 'Secure Payment',
    description: 'Your payments are processed securely with our partners.',
    icon: <Lock size={36} className="text-blue-500" />
  }
];

export default function WhyShop() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800">Why Shop With NovaTech?</h2>
          <p className="text-gray-500 mt-2 max-w-2xl mx-auto">
            Premium gadget shopping experience built for speed, trust, and reliability.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div key={feature.name} className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition-all text-center">
              <div className="flex justify-center mb-4">
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold mb-2">{feature.name}</h3>
              <p className="text-gray-600 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
