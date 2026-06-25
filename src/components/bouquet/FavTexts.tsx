import { motion } from "motion/react";
import { Reveal } from "./Reveal";

interface NotepadItem {
  id: number;
  text: string;
  rotate: number;
  color: string;
  tapeColor: string;
  tapeWidth: string;
  tapeRotate: string;
  font: string;
  fontSize: string;
  lineHeight: string;
  layer: "front" | "middle" | "back";
  texture: "lined" | "grid" | "plain" | "dots";
}

const allNotes: NotepadItem[] = [
  // ROW 1
  {
    id: 1,
    layer: "back",
    text: `Riii...\nSaw a film tdy but tht connected to us both. It was so good tht thy go for 1 week of trip together, having fun nd everything watever i had imagined with u I saw that in the movie . Mainly the hero helping her to find the child inside her , it was damn fucking thing, but whn i realised tht while watching movie i remembered youhhh. From morning i didn't remember youh much I was doing my work nd being happily but after seeing tht I am missing you more giraffee. Whn will u txt me back idiot 😭\nMiss you my man!!`,
    rotate: -4,
    color: "bg-[#fffbf0] border-[#fde68a]", // Soft Cream
    tapeColor: "bg-rose-300/60 border-rose-400/40",
    tapeWidth: "w-20",
    tapeRotate: "-rotate-2",
    font: "'Caveat', cursive",
    fontSize: "text-[16px] lg:text-[18px]",
    lineHeight: "leading-[22px] lg:leading-[26px]",
    texture: "lined",
  },
  {
    id: 2,
    layer: "front",
    text: `I have my man....\n\nI have my man who loves me to hell and heaven\nI have my man who loves me for how I am\nI have my man who puts me in his lap and arms when I am sad \nI have my man who always wipes my tears when I sob \nI have my man who hugs me tight like he never wants me to go\nI have my man who kisses me very hard that makes me feel i am his \nI have my man who understands even my logic less thoughts \n\nHowdu bro emotional , mentally, physical support inda ik solpa jasthi ne nimna hackond bittidini and I dk it's good or bad antha nu like wanting u emotionally more than being independent . Manshuyare hange alva bro yeli comfort iruthe ale irake ishta padthivi but kami madake try madthidini but ashte nivu beka ago situations barthide . But i will try my best to be independent again thts for sure evn whn if ur there with me, nivu idake bejar agoke antha nu bidalla bro`,
    rotate: 2,
    color: "bg-[#ffe4e1] border-[#fbcfe8]", // Blush Rose
    tapeColor: "bg-sky-300/60 border-sky-400/40",
    tapeWidth: "w-24",
    tapeRotate: "rotate-3",
    font: "'Special Elite', monospace",
    fontSize: "text-[12px] lg:text-[13px]",
    lineHeight: "leading-[18px] lg:leading-[22px]",
    texture: "plain",
  },
  {
    id: 3,
    layer: "middle",
    text: `Rii, it's 999 days of togetherness.\nU hv always just made  me happy  evn though  we had lots of fights , tears , ego, avoiding each other but all negative emotions were also filled with ur love . I am overwhelmed to be yours now and forever. Thanks for everything my giraffe 🫶\nI always make u bored by writing big paragraphs so this time something creatively i have written  for u  so i hope it brings a smile on your face 😁😘\n\nNima kannalli kannute nann mele iro loveuu,\nadu fix maduthe nann life ali iro scarsuu\nNivu kodo ah lip lockuu , cheek and forehead kissu,\nMaduthe nann full heartu meltuu, thts pure blissuu.\nNim wink? Fireu. Nim flirt? Superuu,\nNim vichara bandre , my heart says "I am yoursuu" .\nnim shoulders koduthe full comfy feelu , nim arms ali apkondu malkondre world gets muteuu\nHange nann jeevan dali iro chaos , worries aguthe enduu.\nYou're not just a page, you're the whole loveu chapteru,\nNima jotheyali lifeu turned into a sweet laughteruu.\nPlanu simpleu, straightu and boldu,\nHug madko, let's grow together olduu.\nPrathi heart beatu heluthe, "just me nd youhh",\nAdike ur my favourite placeuu.\nNam jodi koduthe jealousy super hitu love story,\nNan agbahudu nim future wifeu kanrii.. \n(Hope u liked it and let me know it was  good enough or not)\nLove you riii 💜😘😘`,
    rotate: -2,
    color: "bg-[#e3f2fd] border-[#bae6fd]", // Powder Blue
    tapeColor: "bg-amber-300/60 border-amber-400/40",
    tapeWidth: "w-16",
    tapeRotate: "-rotate-4",
    font: "'Shadows Into Light', cursive",
    fontSize: "text-[14px] lg:text-[16px]",
    lineHeight: "leading-[20px] lg:leading-[24px]",
    texture: "dots",
  },

  // ROW 2
  {
    id: 4,
    layer: "front",
    text: `Riii ...\nGiraffe you kn the love which I hv on u is growing up more nd more now a days after having kiss nd physical touch from youh. Before itself I like physical touch nd now whn it's from youh I am wanting nd craving it more nd more, idk the physical relationship wat we hv is right or wrong but I wanna you rii thts true .  The way u kiss me so hard each nd every  time makes me feel like omg he loves me so much nd has so much lust to kiss me so badly antha. U kn I was happy so much bcoz i am the first girl ur kissing nd having liplock evn though there were so many girls who liked you , yaa broo I am selfish, U nd ur kisses are only for me babe😘 . From before I trust u much rii bcoz thy way ur with me always showing love,care and making happy has made it up too strong . Nd ik tht u won't cross the limits which I tel soo for everything i accepted nd trusted u . U ask my permission nd only thn u hv touched by body nd I gave permission as I was totally ok for it antha ne . I totally fell for u nd the way u love me. Mainly the efforts u put for sruj is just 🤌 ,If i ask to meet schedules na manage madi u wil come nd  meet me, I don't like it antha helidre u will stop it , how much ever i irritate u , u never get angry on me nd idu varegu nann mele voice kuda raise madilla nivu nd ee thara thousands of reason  kottidra in just 2 yrs to make me trust nd love you more. Yaa every one has some negative side in them no one is prefect nd good here soo whn I love you for this thousand reason those flaws, mistakes are not making me change my mind nd heart to unlove u, so whatever it is I will keep loving you more nd more ri. \nThe physical relationship which I hv with u always is just comforting evn if it pains sometimes, the way u hit my ass it pains broo so solpa handle me gently. The way u kiss my cheeks,lips,forehead nd grab my waist nd lift up to hug me nd play with my B"s all are just nice u do it as u hv experience 😅 . everything gives me so much comfort nd good feel tht make me feel to hv much more Romance with you. Ur just my comfort zone for everything broo let it be romance or for having a good time to just share my thoughts nd insecurities .. Rii ur just my comfort man where I can be however I want \nI just love u more babe nd keep loving me more rii😘😘\nLove you!!rii ♥️😘`,
    rotate: 5,
    color: "bg-[#fce4ec] border-[#fbcfe8]", // Pastel Pink
    tapeColor: "bg-emerald-300/60 border-emerald-400/40",
    tapeWidth: "w-20",
    tapeRotate: "rotate-2",
    font: "'La Belle Aurore', cursive",
    fontSize: "text-[12px] lg:text-[14px]",
    lineHeight: "leading-[18px] lg:leading-[22px]",
    texture: "grid",
  },
  {
    id: 5,
    layer: "back",
    text: `i wanna love him more,\nNam hudga pappa , he deserves each nd every bit of love uk\n\nOhh is it so? Why?\n\nWhy bcoz he is not understood by anyone, no one cares about him , no one shows love \nSoo I shld atleast love nd understand him broo\nHe is soo good from heart uk, he is soo sweet ,nice nd straight forward boy\n\nSoo i wanna love him more broo ashte`,
    rotate: -3,
    color: "bg-[#fff0e6] border-[#fed7aa]", // Peach Cream
    tapeColor: "bg-purple-300/60 border-purple-400/40",
    tapeWidth: "w-28",
    tapeRotate: "-rotate-1",
    font: "'Courier Prime', monospace",
    fontSize: "text-[14px] lg:text-[16px]",
    lineHeight: "leading-[22px] lg:leading-[26px]",
    texture: "plain",
  },
  {
    id: 6,
    layer: "middle",
    text: `MY PURPLE 💜💜💜💜.. \nGiraffe wat can i tel abt u riii, from past 2 yrs u are always there for me, taking care of me as ur kid , motivating and advising me no matter wat ever the situation is ur always there for ur sruj.. THANK YOU SO MUCH\n24/5/2024 -  The unexpected day\n    The day started with u nd it also ended with a very good memory of us together. The whole day tht I spent with u each nd every second evn now I am remembering it. The moment tht u created to give me the bracelet was so amazing nd I was surprised nd happy for it , after tht the hug moment, jacket moment, dancing, singing songs whn we were free all the moments are so good evn now nd I want to live in those moments again I feel. \nU may feel like for such small things she fell for me so soon but those small things are the best moments every time I love it and it was from u that's more special, the best day.. \n\nMy giraffe has always been the best for me and that's why I fall for u . Love, care, support, advice, suggestions, solutions to all problems  and Overthinking for each and everything u stand for me . Even though we fight much at that time too u won't show ur anger much and speak with a low and soft tone but I understand u hv got angry on me . But thank u so much for being so kind, understanding and standing beside me for everything. The 2 yrs with u is the most time spent with all these laughs, stare, teasing irritating, fighting I want it forever to be like that. The automatic smile whn I see u is🤌 lucky to hv u my purple \nLOVE YOU 😘💜💫`,
    rotate: -4,
    color: "bg-[#e0f2f1] border-[#a7f3d0]", // Mint Green
    tapeColor: "bg-orange-300/60 border-orange-400/40",
    tapeWidth: "w-16",
    tapeRotate: "rotate-4",
    font: "'Just Another Hand', cursive",
    fontSize: "text-[18px] lg:text-[22px]",
    lineHeight: "leading-[22px] lg:leading-[26px]",
    texture: "lined",
  },
];

const row1 = allNotes.slice(0, 3);
const row2 = allNotes.slice(3, 6);

export function FavTexts() {
  return (
    <section className="w-full max-w-[1600px] mx-auto py-12 select-none h-auto min-h-[80vh] pb-32 flex flex-col justify-start relative">
      
      <div className="w-full flex flex-col items-center justify-center pt-8 mb-20 lg:mb-28 shrink-0 z-40 relative">
        <Reveal className="text-center">
          <h2 className="font-serif text-5xl md:text-6xl italic text-pink-100 drop-shadow-md">little notes</h2>
          <p className="mt-3 text-sm tracking-[0.2em] text-pink-300 uppercase font-semibold drop-shadow-sm">
            favorite texts & thoughts
          </p>
        </Reveal>
      </div>

      {/* 
        DESKTOP LAYOUT 
        - Entire collage is centered dynamically (mx-auto) 
        - Aggressive negative spacing pulls notes into a tight central cluster
      */}
      <div className="hidden md:flex flex-col w-full max-w-[80vw] lg:max-w-[70vw] mx-auto h-full min-h-[60vh] gap-y-[20px] lg:gap-y-[40px] justify-center items-center relative mt-16 lg:mt-24">
        
        {/* ROW 1 */}
        <div className="flex w-full flex-row justify-center items-center relative -space-x-8 lg:-space-x-12 xl:-space-x-16">
          {row1.map((note) => <NoteCard key={note.id} note={note} />)}
        </div>

        {/* ROW 2 */}
        <div className="flex w-full flex-row justify-center items-center relative -space-x-8 lg:-space-x-12 xl:-space-x-16">
          {row2.map((note) => <NoteCard key={note.id} note={note} />)}
        </div>

      </div>

      <div className="flex md:hidden w-full overflow-x-auto snap-x snap-mandatory gap-6 px-6 pb-8 hide-scrollbar pt-4">
        {allNotes.map((note) => (
          <div key={note.id} className="snap-center shrink-0 w-[280px]">
            <NoteCard note={note} isMobile />
          </div>
        ))}
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Caveat&family=Courier+Prime&family=Homemade+Apple&family=Just+Another+Hand&family=La+Belle+Aurore&family=Reenie+Beanie&family=Shadows+Into+Light&family=Special+Elite&family=Waiting+for+the+Sunrise&family=Zeyada&display=swap');
        
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}

function NoteCard({ note, isMobile = false }: { note: NotepadItem, isMobile?: boolean }) {
  let depthClasses = "";
  let depthScale = 1;

  if (!isMobile) {
    if (note.layer === "back") {
      depthClasses = "opacity-85 blur-[0.3px] z-10 shadow-[0_8px_20px_rgba(0,0,0,0.15)]";
      depthScale = 0.95;
    } else if (note.layer === "middle") {
      depthClasses = "opacity-[0.96] z-20 shadow-[0_15px_35px_rgba(0,0,0,0.2)]";
      depthScale = 1.0;
    } else {
      depthClasses = "opacity-100 z-30 shadow-[0_25px_55px_-10px_rgba(0,0,0,0.3)]";
      depthScale = 1.05;
    }
  } else {
    depthClasses = "opacity-100 shadow-[0_15px_35px_rgba(0,0,0,0.2)] z-20";
    depthScale = 1.0;
  }

  const renderTexture = () => {
    if (note.texture === "lined") {
      return (
        <div 
          className="absolute inset-0 opacity-[0.06] pointer-events-none rounded-2xl"
          style={{
            backgroundImage: "repeating-linear-gradient(to bottom, transparent 0px, transparent 27px, #000 27px, #000 28px)",
            backgroundSize: "100% 28px",
            backgroundPosition: "0 14px"
          }}
        />
      );
    }
    if (note.texture === "grid") {
      return (
        <div 
          className="absolute inset-0 opacity-[0.04] pointer-events-none rounded-2xl"
          style={{
            backgroundImage: "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)",
            backgroundSize: "20px 20px"
          }}
        />
      );
    }
    if (note.texture === "dots") {
      return (
        <div 
          className="absolute inset-0 opacity-[0.12] pointer-events-none rounded-2xl"
          style={{
            backgroundImage: "radial-gradient(#000 1px, transparent 1px)",
            backgroundSize: "15px 15px"
          }}
        />
      );
    }
    return null;
  };

  // Maps flat color names to premium gradient styles
  const getGradientColor = (id: number) => {
    switch (id) {
      case 1: // Soft Cream
        return "bg-gradient-to-br from-[#fffdf6] via-[#fffcf0] to-[#fcf7e1] border-amber-200/50";
      case 2: // Blush Rose
        return "bg-gradient-to-br from-[#fff0f3] via-[#ffe4e6] to-[#ffd1d7] border-pink-200/50";
      case 3: // Powder Blue
        return "bg-gradient-to-br from-[#f0f9ff] via-[#e0f2fe] to-[#bae6fd] border-sky-200/50";
      case 4: // Pastel Pink
        return "bg-gradient-to-br from-[#fdf2f8] via-[#fce7f3] to-[#fbcfe8] border-purple-200/50";
      case 5: // Peach Cream
        return "bg-gradient-to-br from-[#fff7ed] via-[#ffedd5] to-[#fed7aa] border-orange-200/50";
      case 6: // Mint Green
        return "bg-gradient-to-br from-[#f0fdf4] via-[#dcfce7] to-[#bbf7d0] border-emerald-200/50";
      default:
        return "bg-gradient-to-br from-white to-neutral-50 border-neutral-200";
    }
  };

  // Render a luxurious metallic gold paperclip or design stamp
  const renderCardDecor = (id: number) => {
    if (id % 3 === 0) {
      // Elegant Gold Paperclip
      return (
        <div className="absolute top-2 left-6 w-5 h-12 pointer-events-none z-30 opacity-90 drop-shadow-md">
          <svg viewBox="0 0 24 60" className="w-full h-full fill-none stroke-amber-500/80 stroke-[2.5]">
            <path d="M12,4 L12,48 C12,52 8,56 4,56 C0,56 -4,52 -4,48 L-4,16 C-4,10 0,6 6,6 C12,6 16,10 16,16 L16,40 C16,44 14,46 11,46 C8,46 6,44 6,40 L6,20" />
          </svg>
        </div>
      );
    }
    if (id % 3 === 1) {
      // Elegant Gold Stamp/Embroidery
      return (
        <div className="absolute bottom-4 right-4 w-8 h-8 pointer-events-none z-20 opacity-30 select-none">
          <svg viewBox="0 0 24 24" className="w-full h-full fill-amber-700">
            <path d="M12,2 C12,2 15,6 18,9 C21,12 21,16 18,19 C15,22 12,22 12,22 C12,22 9,22 6,19 C3,16 3,12 6,9 C9,6 12,2 12,2 Z" />
          </svg>
        </div>
      );
    }
    // Pressed Leaf/Heart Stamp
    return (
      <div className="absolute bottom-4 right-4 w-8 h-8 pointer-events-none z-20 opacity-20 select-none text-rose-800 text-xl">
        ♥
      </div>
    );
  };

  return (
    <div className="perspective-[1200px] py-4">
      <motion.div
        style={{ rotate: isMobile ? 0 : note.rotate, scale: depthScale }}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: isMobile ? 1 : (note.layer === "back" ? 0.85 : note.layer === "middle" ? 0.96 : 1), y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        whileHover={{
          scale: 1.08,
          rotate: 0,
          rotateX: 6,
          rotateY: -6,
          zIndex: 60,
          filter: "blur(0px)",
          opacity: 1,
          boxShadow: "0 35px 70px -15px rgba(0,0,0,0.45), 0 0 20px rgba(244,114,182,0.15)",
          transition: { duration: 0.35, ease: "easeOut" },
        }}
        className={`relative flex-shrink-0 transition-all duration-300 w-[340px] lg:w-[450px] xl:w-[500px] h-[280px] lg:h-[350px] xl:h-[400px] hover:z-[100] ${depthClasses}`}
      >
        <div className={`relative ${getGradientColor(note.id)} h-full w-full flex flex-col p-6 lg:p-8 rounded-3xl overflow-hidden group border border-white/50 backdrop-blur-md`}>
          
          {/* Glowing subtle gradient mesh overlay inside card */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-black/[0.02] pointer-events-none rounded-3xl" />

          {/* Luxury Washi Tape: semi-transparent, rotating, with gold leaf glow and deckled edge */}
          <div className={`absolute -top-3.5 left-1/2 -translate-x-1/2 ${note.tapeWidth} h-7 ${note.tapeColor} border border-white/40 backdrop-blur-[3px] ${note.tapeRotate} shadow-md z-20 opacity-85 rounded-[2px] overflow-hidden before:absolute before:inset-0 before:bg-gradient-to-r before:from-amber-200/20 before:via-transparent before:to-amber-200/20`}>
            {/* Tiny gold glitter dots on washi tape */}
            <div className="absolute inset-0 opacity-40 pointer-events-none" style={{
              backgroundImage: "radial-gradient(#d97706 1px, transparent 1px)",
              backgroundSize: "6px 6px"
            }} />
          </div>
          
          {renderTexture()}
          {renderCardDecor(note.id)}

          <div className="relative z-10 w-full h-full overflow-y-auto hide-scrollbar pt-4 pr-1">
            <p 
              className={`text-neutral-800/90 tracking-wide whitespace-pre-wrap ${note.fontSize} ${note.lineHeight} drop-shadow-[0_0.5px_0.5px_rgba(255,255,255,0.8)]`}
              style={{ fontFamily: note.font, wordBreak: "break-word" }}
            >
              {note.text}
            </p>
          </div>

          {/* Premium gold foil card corner highlights */}
          <div className="absolute bottom-0 right-0 w-8 h-8 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="absolute bottom-1 right-1 w-3 h-3 border-r border-b border-amber-400/60 rounded-br-lg" />
            <div className="absolute bottom-1.5 right-1.5 w-1.5 h-1.5 border-r border-b border-amber-400/40 rounded-br-sm" />
          </div>
          <div className="absolute top-0 left-0 w-8 h-8 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="absolute top-1 left-1 w-3 h-3 border-l border-t border-amber-400/60 rounded-tl-lg" />
            <div className="absolute top-1.5 left-1.5 w-1.5 h-1.5 border-l border-t border-amber-400/40 rounded-tl-sm" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
