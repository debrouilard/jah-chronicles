export default function Footer() {
  return (
    <footer className="bg-black/90 border-t border-reggae-gold/20 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Jah Chronicles - A Tribute to Bob Marley
          </p>
          <p className="text-gray-500 text-xs mt-2">
            "One love, one heart, let's get together and feel all right."
          </p>
        </div>
      </div>
    </footer>
  )
}
