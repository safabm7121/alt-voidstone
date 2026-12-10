// src/pages/ReturnPolicy.jsx
export default function ReturnPolicy() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16 text-gray-300">
      <h1 className="text-4xl font-black uppercase tracking-tighter text-white mb-8">Return Policy</h1>
      <div className="space-y-6 text-sm leading-relaxed">
        <p>We want you to love your Voidstone piece. If something isn't right, here's how returns work.</p>
        <h2 className="text-xl font-bold text-white mt-8">Returns</h2>
        <p>You have <strong>10 days</strong> from the delivery date to request a return. Items must be unworn, unwashed, and in their original condition with all tags attached.</p>
        <h2 className="text-xl font-bold text-white mt-8">Return Shipping</h2>
        <p>Customers are responsible for return shipping costs. We recommend using a trackable service, as we cannot refund items lost in transit.</p>
        <h2 className="text-xl font-bold text-white mt-8">Refunds</h2>
        <p>Once we receive and inspect your return, we will process your refund to the original payment method within <strong>5-7 business days</strong>. You will receive an email confirmation when this is done.</p>
        <h2 className="text-xl font-bold text-white mt-8">Questions?</h2>
        <p>Contact us at <a href="mailto:voidstonestudio@gmail.com" className="text-[#ff6b35] underline">voidstonestudio@gmail.com</a>.</p>
      </div>
    </div>
  );
}