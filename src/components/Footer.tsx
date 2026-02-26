export default function Footer() {
  return (
    <footer className="bg-white shadow-inner py-6 mt-8">
      <div className="container mx-auto px-4 text-center text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} CashPredictor. All rights reserved.</p>
        <p className="mt-1">Empowering freelancers with financial clarity.</p>
      </div>
    </footer>
  );
}
