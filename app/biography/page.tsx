'use client'

import Image from 'next/image'

export default function Biography() {
  return (
    <div className="min-h-screen">
      {/* Header with background image */}
      <section className="relative h-64 md:h-80 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/biography-header.png"
            alt="Bob Marley"
            fill
            className="object-cover opacity-60"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
        </div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-reggae-gold drop-shadow-2xl mb-2">
            Biography
          </h1>
          <p className="text-xl text-gray-200">
            The Life and Journey of Bob Marley
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto py-12 px-4">
        {/* Early Life */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-reggae-gold mb-6">Early Life</h2>
          <div className="bg-gray-800/50 rounded-lg p-6 border border-reggae-gold/20 mb-6">
            <div className="relative w-full h-64 mb-4 rounded overflow-hidden">
              <Image
                src="/young-bob-marley.png"
                alt="Young Bob Marley"
                fill
                className="object-cover"
              />
            </div>
            <p className="text-gray-300 leading-relaxed">
              Robert Nesta Marley was born on February 6, 1945, in Nine Mile, a small village in 
              Saint Ann Parish, Jamaica. His father, Norval Sinclair Marley, was a white Jamaican 
              of English descent, and his mother, Cedella Booker, was a black Jamaican. Growing up 
              in rural Jamaica, Bob was exposed to the rich musical traditions of the island, 
              including mento, ska, and early reggae.
            </p>
          </div>
        </section>

        {/* Musical Beginnings */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-reggae-gold mb-6">Musical Beginnings and The Wailers</h2>
          <div className="bg-gray-800/50 rounded-lg p-6 border border-reggae-gold/20">
            <p className="text-gray-300 leading-relaxed mb-4">
              In 1955, Bob moved to Trench Town, Kingston, where he met future bandmates Bunny Wailer 
              (Neville Livingston) and Peter Tosh (Winston McIntosh). Together, they formed "The 
              Wailing Wailers" in 1963, later shortened to "The Wailers." Their first hit, "Simmer 
              Down," topped the Jamaican charts in 1964.
            </p>
            <p className="text-gray-300 leading-relaxed">
              The group worked with legendary producer Lee "Scratch" Perry in the late 1960s, 
              creating groundbreaking tracks that would define the reggae sound. Their early albums 
              like "The Wailing Wailers" (1965) and "Soul Rebels" (1970) established them as 
              pioneers of the genre.
            </p>
          </div>
        </section>

        {/* Global Rise */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-reggae-gold mb-6">Global Rise and Breakthrough Albums</h2>
          <div className="bg-gray-800/50 rounded-lg p-6 border border-reggae-gold/20">
            <p className="text-gray-300 leading-relaxed mb-4">
              In 1973, The Wailers signed with Island Records and released "Catch a Fire," which 
              introduced reggae to international audiences. The album featured hits like "Stir It Up" 
              and "Concrete Jungle." Later that year, "Burnin'" was released, featuring classics 
              like "Get Up, Stand Up" and "I Shot the Sheriff" (which Eric Clapton would later cover, 
              bringing reggae to even wider audiences).
            </p>
            <p className="text-gray-300 leading-relaxed mb-4">
              After Bunny Wailer and Peter Tosh left the group in 1974, Bob continued as "Bob Marley 
              & The Wailers" with the I-Threes (Rita Marley, Marcia Griffiths, and Judy Mowatt) 
              providing backing vocals. Albums like "Natty Dread" (1974), "Rastaman Vibration" (1976), 
              and "Exodus" (1977) solidified his status as a global superstar.
            </p>
            <p className="text-gray-300 leading-relaxed">
              "Exodus," recorded in London after an assassination attempt, is considered one of the 
              greatest albums of all time. It featured iconic tracks like "Jamming," "One Love," 
              and "Three Little Birds," songs that continue to resonate with audiences worldwide.
            </p>
          </div>
        </section>

        {/* Rastafarian Beliefs */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-reggae-gold mb-6">Rastafarian Beliefs and Ethiopian Orthodox Baptism</h2>
          <div className="bg-gray-800/50 rounded-lg p-6 border border-reggae-gold/20">
            <p className="text-gray-300 leading-relaxed mb-4">
              Bob Marley converted to Rastafarianism in 1966, a faith that would deeply influence 
              his music, lifestyle, and worldview. Rastafarianism emphasizes the divinity of 
              Haile Selassie I, the former Emperor of Ethiopia, and promotes themes of African 
              unity, resistance to oppression, and spiritual liberation.
            </p>
            <p className="text-gray-300 leading-relaxed mb-4">
              In 1980, Bob was baptized as Berhane Selassie (Light of the Trinity) in the Ethiopian 
              Orthodox Church in Kingston, Jamaica. This baptism reflected his deep spiritual 
              commitment and connection to Ethiopia, which Rastafarians view as Zion.
            </p>
            <p className="text-gray-300 leading-relaxed">
              His Rastafarian beliefs were central to his music, inspiring songs about freedom, 
              resistance, and unity. His dreadlocks, use of ganja (marijuana) as a sacrament, 
              and references to Jah (God) became iconic symbols of his faith and message.
            </p>
          </div>
        </section>

        {/* Final Years */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-reggae-gold mb-6">Final Years, Death, and Burial</h2>
          <div className="bg-gray-800/50 rounded-lg p-6 border border-reggae-gold/20">
            <p className="text-gray-300 leading-relaxed mb-4">
              In 1977, Bob was diagnosed with acral lentiginous melanoma, a form of skin cancer. 
              Despite medical advice, he continued to tour and perform, driven by his mission to 
              spread his message of love and unity.
            </p>
            <p className="text-gray-300 leading-relaxed mb-4">
              His final studio album, "Uprising" (1980), featured powerful tracks like "Could You 
              Be Loved," "Redemption Song," and "Forever Loving Jah." "Redemption Song," with 
              its acoustic arrangement and powerful lyrics about mental emancipation, stands as 
              one of his most profound works.
            </p>
            <p className="text-gray-300 leading-relaxed mb-4">
              Bob's last concert was at the Stanley Theater in Pittsburgh, Pennsylvania, on 
              September 23, 1981. He passed away on May 11, 1981, at the age of 36, at Cedars 
              of Lebanon Hospital in Miami, Florida.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Bob Marley was buried in Nine Mile, Jamaica, his birthplace, in a mausoleum. He 
              was laid to rest with his red Gibson Les Paul guitar, a Bible opened to Psalm 23, 
              and a stalk of ganja—symbols of his music, faith, and Rastafarian beliefs. His 
              legacy continues to inspire millions around the world, and his music remains a 
              powerful force for peace, unity, and social justice.
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}
