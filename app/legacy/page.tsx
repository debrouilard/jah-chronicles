'use client'

import Image from 'next/image'

export default function Legacy() {
  return (
    <div className="min-h-screen">
      {/* Header with background image */}
      <section className="relative h-64 md:h-80 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/legacy-header.png"
            alt="Bob Marley performing"
            fill
            className="object-cover opacity-60"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
        </div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-reggae-gold drop-shadow-2xl mb-2">
            Legacy & Impact
          </h1>
          <p className="text-xl text-gray-200">
            The Enduring Influence of Bob Marley
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto py-12 px-4">
        {/* Influence on Reggae */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-reggae-gold mb-6">Influence on Reggae and Global Music</h2>
          <div className="bg-gray-800/50 rounded-lg p-6 border border-reggae-gold/20">
            <p className="text-gray-300 leading-relaxed mb-4">
              Bob Marley is widely credited with bringing reggae music to international audiences. 
              Before his breakthrough, reggae was largely confined to Jamaica. Through albums like 
              "Catch a Fire" and "Exodus," he transformed reggae into a global phenomenon, 
              influencing countless artists across genres.
            </p>
            <p className="text-gray-300 leading-relaxed">
              His unique sound—characterized by syncopated rhythms, bass-heavy arrangements, and 
              socially conscious lyrics—has inspired generations of musicians. Artists from The 
              Clash to Lauryn Hill, from UB40 to Bruno Mars, have cited Bob Marley as a major 
              influence. His music continues to be sampled, covered, and referenced in contemporary 
              popular culture.
            </p>
          </div>
        </section>

        {/* Political and Social Activism */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-reggae-gold mb-6">Political and Social Activism</h2>
          <div className="bg-gray-800/50 rounded-lg p-6 border border-reggae-gold/20">
            <p className="text-gray-300 leading-relaxed mb-4">
              Bob Marley used his music as a platform for social and political change. Songs like 
              "Get Up, Stand Up," "War," and "Zimbabwe" addressed issues of oppression, inequality, 
              and liberation. He was a vocal advocate for African unity and the rights of 
              marginalized communities.
            </p>
            <p className="text-gray-300 leading-relaxed mb-4">
              Perhaps his most famous act of political activism was the One Love Peace Concert in 
              1978, where he brought together Jamaican political rivals Michael Manley and Edward 
              Seaga on stage, holding their hands together in a symbol of unity during a time of 
              intense political violence.
            </p>
            <p className="text-gray-300 leading-relaxed">
              His performance at Zimbabwe's independence celebration in 1980 was a powerful moment 
              for African liberation movements. Through his music, Bob Marley gave voice to the 
              struggles of oppressed people worldwide, making him a symbol of resistance and hope.
            </p>
          </div>
        </section>

        {/* Cultural Impact */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-reggae-gold mb-6">Cultural Impact in Jamaica, Africa, and Worldwide</h2>
          <div className="bg-gray-800/50 rounded-lg p-6 border border-reggae-gold/20">
            <p className="text-gray-300 leading-relaxed mb-4">
              In Jamaica, Bob Marley is a national hero. His image appears on currency, stamps, and 
              monuments. His music is played at celebrations, protests, and everyday gatherings. 
              He represents the spirit of Jamaican resilience and creativity, embodying the 
              island's cultural identity on the world stage.
            </p>
            <p className="text-gray-300 leading-relaxed mb-4">
              Across Africa, Bob Marley is revered as a champion of Pan-Africanism and liberation. 
              His songs about African unity, such as "Africa Unite" and "Zimbabwe," resonated 
              deeply with independence movements and continue to inspire African artists and 
              activists. He is seen as a bridge between the African diaspora and the continent.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Globally, Bob Marley's image and music have become symbols of peace, love, and 
              resistance. His face appears on posters, t-shirts, and murals worldwide. His 
              songs are played at protests, festivals, and celebrations across cultures. He has 
              become one of the most recognizable and beloved figures in popular culture, 
              transcending music to become a global icon of peace and unity.
            </p>
          </div>
        </section>

        {/* Posthumous Recognition */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-reggae-gold mb-6">Posthumous Recognition and Honors</h2>
          <div className="bg-gray-800/50 rounded-lg p-6 border border-reggae-gold/20">
            <p className="text-gray-300 leading-relaxed mb-4">
              Since his death, Bob Marley has received numerous honors and recognitions. In 1994, 
              he was posthumously inducted into the Rock and Roll Hall of Fame. In 2001, he 
              received a Grammy Lifetime Achievement Award. His album "Exodus" was named Album 
              of the Century by Time magazine in 1999.
            </p>
            <p className="text-gray-300 leading-relaxed mb-4">
              In 2010, the Jamaican government declared February 6 (Bob Marley's birthday) as Bob 
              Marley Day. His former home in Kingston has been converted into the Bob Marley Museum, 
              attracting thousands of visitors each year. His birthplace in Nine Mile is also a 
              major tourist destination and pilgrimage site.
            </p>
            <p className="text-gray-300 leading-relaxed mb-4">
              Statues and memorials to Bob Marley have been erected in cities around the world, 
              including Kingston, Addis Ababa, and Banatski Sokolac. His music continues to sell 
              millions of copies annually, and his influence on contemporary music remains profound.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Perhaps most importantly, Bob Marley's message of love, unity, and resistance continues 
              to inspire new generations. His songs are taught in schools, covered by artists, 
              and used in movements for social justice. His legacy is not just in the music he 
              created, but in the hope and inspiration he continues to provide to millions around 
              the world.
            </p>
          </div>
        </section>

        {/* Quote */}
        <div className="bg-gray-800/50 rounded-lg p-8 border-l-4 border-reggae-gold">
          <blockquote className="text-2xl text-gray-200 italic text-center mb-4">
            "My music will go on forever. Maybe it's a fool say that, but when me know facts me can say facts. My music will go on forever."
          </blockquote>
          <p className="text-center text-reggae-gold">— Bob Marley</p>
        </div>
      </div>
    </div>
  )
}
