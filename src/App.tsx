import React, { useState } from "react"
import MarginaliaPortfolioTemplate from "@/components/ui/marginalia-portfolio-template"

export default function App() {
  const [videoOpen, setVideoOpen] = useState(false)

  return (
    <>
      {/* Botão Flutuante de Vídeo da Banda */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
        <button
          onClick={() => setVideoOpen(true)}
          className="group flex items-center gap-2 sm:gap-3 px-3.5 py-2 sm:px-5 sm:py-3 rounded-full bg-amber-600 hover:bg-amber-500 text-white shadow-xl shadow-amber-950/30 transition-all duration-300 hover:scale-105 active:scale-95 border border-amber-400/40 cursor-pointer"
          title="Assistir a Zoco Dimande ao Vivo com a Banda"
        >
          <span className="relative flex h-2.5 w-2.5 sm:h-3 sm:w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-200 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 sm:h-3 sm:w-3 bg-white"></span>
          </span>
          <span className="font-medium text-xs sm:text-sm tracking-wide">
            ▶ Ver Vídeo ao Vivo
          </span>
        </button>
      </div>

      {/* Modal do Vídeo */}
      {videoOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 animate-in fade-in duration-200"
          onClick={() => setVideoOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl bg-neutral-950 rounded-2xl overflow-hidden shadow-2xl border border-neutral-800"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Cabeçalho do Modal */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-800 bg-neutral-900/80">
              <div>
                <h3 className="text-white font-semibold text-lg tracking-wide">
                  Zoco Dimande &amp; Banda ao Vivo
                </h3>
                <p className="text-xs text-amber-400 font-medium">
                  Sessão em concerto ao vivo · Maputo, Moçambique
                </p>
              </div>
              <button
                onClick={() => setVideoOpen(false)}
                className="text-neutral-400 hover:text-white p-2 rounded-lg hover:bg-neutral-800 transition-colors text-xl font-bold cursor-pointer"
                aria-label="Fechar vídeo"
              >
                ✕
              </button>
            </div>

            {/* Reprodutor de Vídeo */}
            <div className="relative aspect-video bg-black flex items-center justify-center">
              <video
                src="/videos/videoDaBanda.mp4"
                controls
                autoPlay
                playsInline
                className="w-full h-full object-contain"
              />
            </div>

            {/* Rodapé do Modal */}
            <div className="px-6 py-3 bg-neutral-900 text-neutral-400 text-xs flex justify-between items-center">
              <span>Afro-Jazz Moçambicano &amp; Ritmos de Marrabenta</span>
              <button
                onClick={() => setVideoOpen(false)}
                className="text-amber-400 hover:underline cursor-pointer"
              >
                Voltar ao portfólio
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Componente Principal do Portfólio */}
      <MarginaliaPortfolioTemplate
        name="Zoco Dimande"
        role="Guitarrista de Jazz &amp; Compositor Moçambicano"
        year="2026"
        location="Maputo, Moçambique"
        title="AfroJazz"
        docLabel="Dossier &amp; Obras"
        portrait="/images/zoco-guitar.jpg"
        traits={[
          "Virtuoso do Afro-Jazz",
          "Timbre George Benson",
          "Alma de Maputo",
          "Balanço da Marrabenta",
          "Mestre do Improviso",
          "Som Aveludado",
        ]}
        greeting="Kanimambo &amp; Saudações."
        bio="Nascido em Maputo, dedico mais de duas décadas de vida ao encontro entre *os ritmos tradicionais de Moçambique* (Marrabenta, Xigubo) e [a fluidez harmónica da guitarra jazz contemporânea]. Desde digressões por África e pela Europa até partilhar o palco com mestres como Jimmy Dludlu, a minha missão sempre foi cantar a alma moçambicana através de *seis cordas e da ressonância quente da guitarra archtop*."
        educationHeading="Trajetória"
        educationIntro="Dos agrupamentos juvenis aos grandes palcos internacionais de festivais."
        education={[
          {
            title: "Organização dos Continuadores de Moçambique",
            place: "Bases Musicais & Agrupamento Cultural Juvenil",
            period: "1994",
            circled: true,
          },
          {
            title: "Agrupamento Mabul & Digressões na África Austral",
            place: "Guitarrista Principal, Arranjador & Co-Compositor",
            period: "2006",
          },
          {
            title: "Festival Internacional de Jazz de Maputo",
            place: "Solista Principal & Artista Residente",
            period: "2018",
          },
          {
            title: "Homenagem Cultural Nacional & Instrumentista Mestre",
            place: "Património Musical de Moçambique",
            period: "2024",
            circled: true,
          },
        ]}
        cvUrl="https://www.youtube.com/results?search_query=Zoco+Dimande"
        cvNote="aponte a câmara para ouvir no YouTube"
        scanLabel="aponte a câmara"
        languages={[
          { name: "Afro-Jazz & Bebop", level: "Mestria", value: 1.0 },
          { name: "Marrabenta & Raízes Moçambicanas", level: "Nativo", value: 1.0 },
          { name: "Bossa Nova & Fusão Latina", level: "Fluente", value: 0.88 },
        ]}
        skillsHeading="Instrumentos &amp; Som"
        tools={[
          {
            name: "Ibanez Archtop",
            mark: "GB",
            bg: "#b45309",
            fg: "#ffffff",
            note: "modelo George Benson com sustain expressivo e aveludado",
          },
          {
            name: "Twin Reverb",
            mark: "Fender",
            bg: "#1f2937",
            fg: "#f9fafb",
            note: "som puro valvulado e reverberação de mola envolvente",
          },
          {
            name: "Chorus Analógico",
            mark: "CE",
            bg: "#1d4ed8",
            fg: "#ffffff",
            note: "textura estéreo e brilho subtil para melodias de balada",
          },
          {
            name: "Cordas Flatwound",
            mark: "Som",
            bg: "#78350f",
            fg: "#fef3c7",
            note: "cordas lisas para ataque suave com polegar e palheta",
          },
        ]}
        toolNote="passe o cursor pelos instrumentos &amp; equipamento"
        toolkitNote="e muito mais repertório ao vivo"
        skillsIntro="Composição e arranjos para formações de jazz, direção musical de ensemble, improvisação harmónica avançada e fusão dos ritmos tradicionais de Moçambique."
        skills={[
          "Improvisação Harmónica",
          "Composição & Arranjos",
          "Direção Musical de Banda",
          "Marrabenta & Polirritmias",
          "Harmonia Jazz & Bebop",
          "Guitarra Solo & Chord-Melody",
          "Gravação em Fita Analógica",
          "Afro-Jazz & World Music",
          "Afinações & Modulações",
          "Solos em Oitavas (Wes / Benson)",
          "Masterclasses & Formação",
          "Produção em Estúdio",
        ]}
        books={[
          { title: "Jimmy Dludlu & Fany Mpfumo", color: "#1f2a2b" },
          { title: "George Benson & Wes Montgomery", color: "#b45309" },
          { title: "Ritmos de Moçambique: Marrabenta & Xigubo", color: "#1e3a5f" },
        ]}
        booksNote="mestres e referências da minha formação"
        projectsHeading="Obras &amp; Repertório."
        projectsNote="composições de referência e concertos ao vivo"
        projects={[
          {
            name: "Ao Vivo com a Banda",
            tagline: "Sessão de concerto em Maputo com banda completa.",
            kind: "Atuação ao Vivo · Vídeo da Banda",
            year: "2025 / 2026",
            summary: "Sinta a energia vibrante de um clube de jazz em Maputo. A banda mergulha num [balanço contagiante de raiz moçambicana], com *solos fluídos de guitarra que pairam sobre uma secção rítmica precisa*.",
            note: "gravado ao vivo com a banda em Maputo",
            challengeLabel: "a essência ao vivo:",
            stats: [
              { value: 100, suffix: "%", label: "energia acústica pura" },
              { value: 6, label: "músicos no ensemble" },
            ],
            images: [
              "/videos/videoDaBanda.mp4",
              "/images/zoco-live.jpg",
              "/images/zoco-suit.jpg",
            ],
            screens: ["cover", "detail", "feed"],
            accent: "#1d4ed8",
            tag: "vídeo ao vivo",
            href: "/videos/videoDaBanda.mp4",
            hrefLabel: "▶ Ver Vídeo Completo ao Vivo",
          },
          {
            name: "Mozfreedom",
            tagline: "Celebração da liberdade e da harmonia moçambicana.",
            kind: "Composição Original · Afro-Jazz",
            year: "Faixa Emblemática",
            summary: "Uma das composições mais aclamadas de Zoco Dimande. Um diálogo luminoso entre [polirritmias tradicionais de Moçambique] e *harmonias sofisticadas do jazz moderno*, guiadas por melodias inesquecíveis na guitarra.",
            challenge: "Conciliar a síncope da Marrabenta tradicional com substituições harmónicas de jazz contemporâneo.",
            challengeLabel: "o desafio:",
            stats: [
              { value: 20, suffix: "+ anos", label: "de carreira musical" },
              { value: 1, suffix: "º", label: "referência do jazz moçambicano" },
            ],
            images: [
              "/images/zoco-live.jpg",
              "/images/zoco-guitar.jpg",
              "/images/zoco-portrait.jpg",
            ],
            screens: ["cover", "stats", "detail"],
            accent: "#b45309",
            tag: "faixa emblemática",
            href: "https://www.youtube.com/results?search_query=Zoco+Dimande+Mozfreedom",
            hrefLabel: "Ouvir no YouTube",
          },
          {
            name: "Samora Para Sempre",
            tagline: "Homenagem comovente à história e memória nacional.",
            kind: "Composição de Tributo · Instrumental",
            year: "Edição Especial",
            summary: "Escrita em homenagem à memória e legado do primeiro presidente de Moçambique, Samora Machel. Começa com [acordes intimistas na guitarra archtop solo] e cresce até *um clímax triunfante e festivo com toda a banda*.",
            note: "gravado com guitarra acústica e guitarra jazz archtop",
            challengeLabel: "o significado:",
            stats: [
              { value: 100, suffix: "%", label: "alma moçambicana" },
              { value: 5, suffix: "★", label: "aclamação da crítica" },
            ],
            images: [
              "/images/zoco-portrait.jpg",
              "/images/zoco-suit.jpg",
              "/images/zoco-live.jpg",
            ],
            screens: ["detail", "feed", "cover"],
            accent: "#78350f",
            tag: "homenagem cultural",
            href: "https://www.youtube.com/results?search_query=Zoco+Dimande+Samora+Para+Sempre",
            hrefLabel: "Ouvir no YouTube",
          },
          {
            name: "Shitaratwine",
            tagline: "Marrabenta jazz veloz e contagiante.",
            kind: "Afro-Fusão · Single Clássico",
            year: "Favorito do Público",
            summary: "Uma demonstração de virtuosismo com oitavas tocadas com o polegar e frases relâmpago de blues. [Força rítmica aliada à precisão melódica], provando *por que Dimande é celebrado como um dos maiores mestres da guitarra em Moçambique*.",
            challenge: "Executar linhas cromáticas a alta velocidade sem perder o suingue dançável da Marrabenta.",
            challengeLabel: "o desafio técnico:",
            stats: [
              { value: 140, suffix: " BPM", label: "andamento pulsante" },
              { value: 10, suffix: "+", label: "festivais internacionais" },
            ],
            images: [
              "/images/zoco-suit.jpg",
              "/images/zoco-guitar.jpg",
              "/images/zoco-live.jpg",
            ],
            screens: ["stats", "cover", "detail"],
            accent: "#15803d",
            tag: "pura energia",
            href: "https://www.youtube.com/results?search_query=Zoco+Dimande+Shitaratwine",
            hrefLabel: "Ouvir no YouTube",
          },
        ]}
        factsHeading="Curiosidades"
        factsNote="notas &amp; reflexões"
        facts={[
          {
            doodle: "guitar",
            text: "A minha guitarra Ibanez GB é a minha segunda voz — extensão do coração, das mãos e das cordas",
          },
          {
            doodle: "music",
            text: "Nascido e criado em Maputo: a Marrabenta, o Tofo e o Chopi correm nas minhas veias",
          },
          {
            doodle: "headphones",
            text: "Eterna admiração e estudo de George Benson, Jimmy Dludlu e Wes Montgomery",
          },
          {
            doodle: "plane",
            text: "Levei o jazz moçambicano dos clubes de Maputo aos festivais de África, Europa e do mundo",
          },
          {
            doodle: "coffee",
            text: "Uma bica bem quente e 30 minutos de arpejos antes de subir a qualquer palco",
          },
          {
            doodle: "heart",
            text: "A música é o maior abraço de esperança, alegria e união que Moçambique dá ao mundo",
          },
        ]}
        thanks="Kanimambo · Muito Obrigado"
        email="zocodimande.management@gmail.com"
        links={[
          {
            label: "Discografia no YouTube",
            href: "https://www.youtube.com/results?search_query=Zoco+Dimande",
            icon: "youtube",
          },
          {
            label: "Vídeo da Banda ao Vivo",
            href: "/videos/videoDaBanda.mp4",
            icon: "video",
          },
          {
            label: "Instagram",
            href: "https://www.instagram.com/zoco1976/",
            icon: "instagram",
          },
          {
            label: "Facebook",
            href: "https://www.facebook.com/zoco.dimande.2025",
            icon: "facebook",
          },
        ]}
        letter="A diretores de festivais, promotores de espetáculos, programadores culturais, colegas músicos e amantes do jazz em todo o mundo:&#10;&#10;Muito obrigado por ouvirem o som de Moçambique. Seja para concertos principais em festivais internacionais, temporadas intimistas em clubes de jazz, masterclasses ou gravações em estúdio, é uma honra imensa partilhar o coração de Maputo com públicos de todas as geografias.&#10;&#10;Vamos conversar, colaborar e fazer a música cantar."
        signature="Zoco Dimande"
        colors={{
          paper: "#faf7f2",
          night: "#14151b",
          ink: "#201e23",
          pen: "#d97706",
        }}
      />
    </>
  )
}
