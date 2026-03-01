import { supabase } from '@/lib/supabase'

export default async function Home() {
  const { data: livres } = await supabase
    .from('livres')
    .select('*')
    .eq('vendu', false)
    .order('created_at', { ascending: false })

  return (
    <div className="min-h-screen bg-amber-50">
      <header className="bg-stone-900 text-amber-100 py-6 px-8 shadow-lg">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold tracking-wide">L'Amateur Bibliophile</h1>
          <p className="text-amber-300 mt-1">Livres d'occasion des éditions Jean de Bonnot</p>
        </div>
      </header>

      <section className="bg-stone-800 text-white py-16 px-8 text-center">
        <h2 className="text-4xl font-bold mb-4">Livres d'exception</h2>
        <p className="text-lg text-stone-300 max-w-2xl mx-auto">
          Découvrez notre sélection d'ouvrages Jean de Bonnot d'occasion.
        </p>
      </section>

      <main className="max-w-6xl mx-auto px-8 py-12">
        <h3 className="text-2xl font-bold text-stone-800 mb-8">Notre catalogue</h3>
        {livres && livres.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {livres.map((livre) => (
              <div key={livre.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
                <div className="bg-stone-200 h-64 flex items-center justify-center">
                  {livre.image_url ? (
                    <img src={livre.image_url} alt={livre.titre} className="h-full w-full object-cover" />
                  ) : (
                    <span className="text-stone-400 text-6xl">📚</span>
                  )}
                </div>
                <div className="p-5">
                  <span className="text-xs bg-amber-100 text-amber-800 px-2 py-1 rounded font-medium">{livre.etat}</span>
                  <h4 className="text-lg font-bold text-stone-800 mt-2">{livre.titre}</h4>
                  <p className="text-stone-500 text-sm mt-1">{livre.auteur}</p>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-2xl font-bold text-stone-900">{livre.prix} €</span>
                    <button className="bg-stone-800 text-white px-4 py-2 rounded hover:bg-stone-700 transition-colors">
                      Acheter
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-stone-500 text-center py-12">Aucun livre disponible pour le moment.</p>
        )}
      </main>

      <footer className="bg-stone-900 text-stone-400 text-center py-6 mt-12">
        <p>© 2026 L'Amateur Bibliophile — Tous droits réservés</p>
      </footer>
    </div>
  )
}
