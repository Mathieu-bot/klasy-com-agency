export default function AboutSection() {
  return (
    <section id="home" className="py-16 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-baumans font-bold mb-6 text-primary">Qui sommes-nous ?</h2>
          <div className="mb-8">
            <img
              src="/equipe-klasycom-agency.png"
              alt="Équipe KlasyCom Agency"
              className="w-full max-w-2xl mx-auto rounded-lg shadow-lg"
            />
          </div>
          <p className="text-lg lg:text-xl mb-8 leading-relaxed">
            Notre équipe est animée par une même passion :{" "}
            <strong>valoriser l'éducation pour façonner un avenir meilleur</strong>. Nous vous écoutons, comprenons vos
            besoins et livrons des solutions digitales optimisées. Nous sommes convaincus qu'une communication claire
            change la perception — et les résultats.
          </p>
          <div className="bg-primary text-primary-foreground p-6 rounded-lg inline-block">
            <p className="text-xl font-baumans font-bold">Notre devise :</p>
            <p className="text-2xl font-baumans mt-2">Valoriser l'Éducation, Façonner l'Avenir</p>
          </div>
        </div>
      </div>
    </section>
  )
}
