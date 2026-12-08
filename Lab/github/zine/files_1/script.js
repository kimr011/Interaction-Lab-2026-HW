var defaultBg = "#f4f3f1";


var placeholderBio = [
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
];

var placeholderQA = [
  { q: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt?",
    a: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur." },
  { q: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia?",
    a: ["Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit.",
        "Praesent blandit laoreet nibh. Fusce convallis metus id felis luctus adipiscing. Pellentesque egestas, neque sit amet convallis pulvinar."] },
  { q: "Nam quam nunc, blandit vel, luctus pulvinar, hendrerit id, lorem?",
    a: "Maecenas nec odio et ante tincidunt tempus. Donec vitae sapien ut libero venenatis faucibus." }
];

var defaultBg = "#f4f3f1";

var artists = [
  {
    name: "Gill Tal", page: "08", color: "#C6D9AD", bg: defaultBg, type: "interview",
    image: "images/gill-tal.png",     
    title: "Fridge,",   
    info: "2015. 7 x Schweppes Tonic Water, 1l, 3 x Relentless, 500ml, 1 x Relentless Zero, 500ml, 1 x Coke Zero, 1 x Peroni 330ml. Courtesy Galerie Buchholz.",     // 작품 설명
    bio: ["Gili Tal (b. 1983) is an artist living and working in London. She holds a BFAin Painting from Camberwell College of Art, London (2003-2006) and an MA in Contemporary Art Theory from Goldsmiths College (2010). Her recent solo exhibitions.,"
    ],
    interviewer: "Giovanna Manzotti",   
    qa: [{ q: "Gill, you have repeatedly returned to the figure of the commercial fridge throughout your practice. How does this subject come about in your work?",
    a: [
        "It came about kind of accidentally. I was installing a show in Tallinn and I was trying to do something with some nice limited editions coke cans I saw in the supermarket there. That didn’t work so I started putting the cans away in the existing gallery fridge, but as I was doing it and the cans were starting to combine with the fridge’s normal contents, I realised there was something going on that I was interested in with that and the idea that it was cold, so the gallery fridge became a work in the show in the end. From there I realised that it would be better if the fridge had a glass door, like in the bars I was working in at the time, so that the contents were always on display and people didn’t need to open it anymore to see ‘the work’. I didn’t like it being interactive. So for the next show which was in London I got five different commercial display fridges and started working with those."] },
  
        { q: "In works such as Fridge (2015) and Kühlschrank (2025), the refrigerator seems to occupy an ambiguous position: it is simultaneously a display, a container, a workplace object and a site of consumption, while also revealing the systems of circulation surrounding the products it contains. In Fridge, for instance, the careful arrangement of bottles and cans seems to reproduce the logic of commercial display and the illusion of abundance, whereas in Kühlschrank, the presence of more incidental or backstage objects appears to disrupt this logic. What interests you about the moment when the fridge shifts from being a device for producing desire and commercial appeal to becoming a site where consumption, labour and circulation become visible?",
    a: "I think it’s kind of about that moment of overlap between the two. I was looking a lot at fridges in various shops and cafes and seeing how the idea of ‘display’ as a signifier is so potent in kind of making us not register if they’re actually quite empty or the other stuff that is being casually dropped into the space, for example, by staff on shift who might be in a hurry, or bits of debris left behind from customers pulling things out. I guess it’s similar to being in shops and how you don’t really ‘see’ the mess they can be in because you’re reading it as a commercial display space and that’s what you’re tuned into, the branding, the big photos etc. So I started to play with how far this read of ‘display’ still holds up even with very few products comprising it, to still say abundance, and everything that that signifies structurally. For example, if you bring a can of Fanta very deliberately to the front of the shelf with its label facing out like they do in shops, it’s quite good at masking the void behind, or the more ‘backstage’ other products that are kind of unofficial that you’re not meant to be reading because you’re attuned to just reading it as ‘display’. I think in the end I was trying to posit two levels of circulation like you say, one being that of goods around the world kind of unchained and then the other one of us users, circumscribed to circulating within that."
   }],
  },


  {
    name: "Carsten Höller", page: "37", color: "#b637d9", bg: defaultBg, type: "article",     // article → interview 로 변경 (Article 목록에서 빠짐)
    label: "TWO UCCA Beijing, China 14.07 — 31.01.27",    
    labelTop: true,   
    image: "images/carsten-holler.png",     
    title: "Installation View of Carsten Höller: Two,",     
    info: "UCCA, Center for Contemporary Art, 2026.",    
 bio: [
      "Doubles. Couples. Pairs. Duos. Binaries. Doppelgänger. The figure of the twin-that identical yet distinct other-holds a fascination both logical and scientific. It offers a neat illusion, but also a pointed interrogation: what, ultimately, is difference? What might have been? What might otherwise be? What is similarity? ",
      "And A trained phytopathologist, Carsten Höller (b. 1961, Brussels) has been interested in doubling for a long time. In 2003, in Stockholm, he held an exhibition with two posters, invitations, websites, and openings. The following year, in Marseille, he mounted a museum survey with paired rooms of identical artworks. In 2008, in a London warehouse, he staged The Double Club-a bar, restaurant, and dance club bisected into Western and Congolese zones.",
      "Like conceptual artists perore and atter nim, Holler establishes sets of rules and follows them through to their logical, sometimes absurd, conclusions. Here, he presents an exhibition in two matching, contrasting halves. Each work on one side finds its twin on the other. The obvious chromatic difference-one half exists in black and white, the other in color-is complicated, amplified, and belied by many more: clocks that move according to different systems, carousels that rotate in opposite directions, dots on a die that echo spots on a mushroom.",
      "The exhibition builds and plays on the rigid symmetry of UCCA's Great Hall, itself the product of a midcentury architectural conversation between Germany and China. The building's halves, subtly split by a doubled gantry rib, are separated by the artist not with a clear axis, but by a zone of ambiguity where twins -here the subjects of an eponymous video work-encounter each other in an uncanny, enclosed room. This room, in turn, can only be entered by the viewer through elaborate passageways.",
    ],    
    interviewer: "Interviewer Name",   
    qa: []    
  },




  {
    name: "Moyra Davey", page: "41", color: "#DE392A", bg: defaultBg, type: "article",
    label: "Article of Moyra Davey",     
    labelTop: true,     
    image: "images/moyra-davey.png",    
    title: "Jane,",  
    info: "1984 Silver gelatin print 20 x 16 inches",    
    bio: [
      "Writing about photographer, filmmaker, and writer Moyra Davey is not writing about Moyra Davey. As in her film, shes there but unseen, not to please the public, as she effortlessly disappears off camera. Writing about Moyra Davey is not just engaging with her work but engaging with the Pantheon of people real or fictional, living or deceased, those she's met or studied —who are the subjects and creators that take place in, shape Davey's work.",
      "It takes less than half a day delving into her archive to encounter the work of Mary Wollstonecraft, Mary Shelley Chantal Acherman, Babette Mangolte, Virginia Woolf, Kathy Acker, Simone Weil, Rainer Werner Fassbinder, Jorge Luis Borges, Jean Luc Godard, Derek Jarman, Jean Genet, Michel Foucoult, Chris Marker, Vivian Gornick, Svetlana Boym, Clarice Lispector, Walter Benjamin. grouped by clusters, per project, or as recurrences, in no specific order.",
      "A brief dialogue with her opens the door to others: Natalia Ginzburg, Jasmina Reeza, Paul Thek, Peter Hujar, Ursula K. Le Guin,... Of course: her work can be experienced independently by this Pantheon, by this group of people and by their own creative production. Her work of art, namely the final result possesses all its own strength and autonomy—it goes without saying. But one can't help thinking that, in her specific case, not knowing and relate to this Pantheon would be like not knowing part of the process that becomes the work itself.",
    ],    
    interviewer: "Interviewer Name",   
    qa: []    
  },


  {
    name: "Thomas Ruff", page: "64", color: "#BBDAF0", bg: defaultBg, type: "interview",
    image: "images/thomas-ruff.png",    
    title: "jpeg ny02,",    
    info: "2004, Thomas Ruff/Artists Rights Society (ARS), New York/VG Bild-Kunst, Germany Courtesy the artist and David Zwirner.",     // 작품 설명
    bio: [  "Thomas Ruff (b. 1958). Born in Zell am Harmersbach, West Germany, Ruff attended the Staatliche Kunstakademie in Düsseldorf from 1977 to 1985. Ruff's work has been the subject of solo exhibitions at prominent institutions worldwide, including Whitechapel Gallery, London (2017); The National Museum of Modern Art, Tokyo (2016; traveled to 21st Century Museum of Contemporary Art, Kanazawa, Japan); Art Gallery of Ontario, Toronto (2016); Stedelijk auseu, aor actu,le Kunst (S.M.A.K.), Chent (2014; traveled to Kunsthalle Düsseldorf); Haus der Kunst, Munich (2012); LWL-Landesmuseur für Kunst und Kulturgeschichte, Münster (2011); Centro de Arte Contemporaned de Málaga, Spain (2011); Castello di Rivoli, Turin (2009); Museum für Ngue Kunst, Freiburg, Germany (2009); Kunsthalle Wien, Vienna (2009); Mücsarnok Kunsthalle, Budapest (2008); Moderna Museet, Stockholm (2007); Sprengel Museum Hannover, Germany (2007); Musée d'art moderne et contemporain, Geneva (2004); and Museo Tamayo, Mexico City (2002). Work by the artist is held in museum collections worldwide, including the Art Institute of Chicago; Dallas Museum of Art; Essi Museum, Klosterneuburg, Austria; Nationalgalere, Berlin; Hirshhorn Museum and Sculpture Garden, Washington, DC; K20 - Kunstsammlung Nordrhein-Westfalen, Düsseldorf; The Metropolitan Museum of Art, New York; Moderna Museet, Stockholm; National Gallery of Victoria, Melbourne; National Museum of Photography, Copenhagen; Solomon R. Guggenheim Museum, New York; and Stedelijk Museum voor Actuele Kunst (S.A.K.), Gent. Ruff lives and works in Düsseldorf." 
    ], 

    interviewer: "Reuben Beren James",   
    qa: [{ q: "I would like to start by discussing the jpegs series. Does the compression grid itself become content for you, the jpeg almost becoming a medium in its own right, somewhat separate from photography?",
    a: [
        "Yes, exactly. I shot analogue for twenty, twenty-five years. Then photography became digitised, and I said, okay, this is a new tool, like a new lens: I have no preoccupation, so if I need it, I’ll use it. In 1996 I got my first email address, and at that time you still went onto the internet via modem, over the telephone line, so it took time to connect, there weren’t many pages yet, and it was very slow. I realised I was seeing a new structure in the image, something I hadn’t seen before. In the analogue world, the smallest part of the image was the grain of the film; then it changed to digital, and the smallest part became the pixel. And then, for the first time, I saw these jpeg artefacts. Because the internet was so slow, images had to be very small; you know the acronym JPEG, Joint Photographic Experts Group, that was a jury that defined the compression rates. So even though the images were small, say 2 megabytes, they were compressed down to 300 kilobytes to travel faster. But that compression rate had consequences for the structure of the image, and I found that interesting: not just the move from film grain to pixel, but continuing that journey to the jpeg artefact."] },
  { q: "Am I right that you were in New York for September 11, 2001, during the attack on the two towers? And you shot photographs during the event?",
    a: "Yes, that’s right. We had planned the opening of Ludwig Mies van der Rohe photographs [l.m.v.d.r., 1999–2001] in New York at David Zwirner, which was in Soho at that time. I was in a hotel on Mercer Street, close to Canal Street. I was in my hotel room when the first plane crashed into the first tower. I went down to the street, and then the second plane crashed into the second tower. It was an awful, dramatic situation. I had a small camera, a Minox, and, like a stupid tourist, you shoot either beautiful things or catastrophes. The streets were crowded, everyone was shouting, everyone was looking downtown towards the Twin Towers, many were crying. I photographed the burning towers. When I got back to Germany and developed the film, there was nothing on it; you could barely recognise anything on the images. But because it was such a dramatic event, I started searching on the internet for images. I found these really small files — the internet’s speed hadn’t increased much yet in 2001 — and ended up with a huge collection of 9/11 photographs, some of them just screenshots from TV footage. I downloaded all of it, and because I was already working with the artefacts and compression rates, when I took one of the 9/11 jpegs I’d downloaded and scaled it down further, to 100 kilobytes, compressed at the worst rate, a rate of 12 — the jpeg structure really showed up." }],
  },
 

  {
    name: "Sveta Mordovskaya", page: "96", color: "#dc39a5", bg: "#ededf1", type: "interview",
    image: "images/sveta-mordovskaya.png",     
    title: "Group Portrait,",  
    info: "2024, Chromogenic print, metal, 188 × 124 × 13 cm Photo: Cedric Mussano, Courtesy of the artist and King’s Leap",   
    bio: [
      "Sveta Mordovskaya (b. 1989), Born in Ulan-Ude, former USSR. Lives and works in Zurich. She has also lived in Vienna and Paris.",
      "She uses different media, lately working mostly with her own photographs as found objects. Sveta Mordovskaya works with photographs she took as a high school student, before receiving any formal education in fine arts or photography, and other photographs from a personal, non-art-related archive.",
      "The images are enlarged, distorted, or combined with objects, thereby shedding their archival function. Rather than nostalgic reminiscence, Mordovskaya is interested in transformation: how private snapshots are reactivated in the present and unfold new meanings. Her work engages with the instability of subjectivity and oscillates between photography, object, and sculpture."
    ],     
    interviewer: "Maya Tounta",     


    qa: [{ q: "You grew up in Ulan-Ude, in southeastern Siberia, in the 1990s and early 2000s, during the profound social and economic transformations that followed the collapse of the Soviet Union. The world around you seems to have been made up of things that didn’t necessarily belong together: Soviet furniture and school rituals alongside new computers and consumer goods; imported anime and Latin American telenovelas, which became common on Russian television; informal spiritual beliefs alongside a rapidly privatising, increasingly capitalist reality. Rather than one world replacing another, these different times, places and systems seem to have simply occupied the same present. How do you think growing up in that particular context has shaped the way you think about art?",
    a: [
        "It is true that growing up I was confronted with elements that seemed to belong to different worlds. New things from abroad were valued higher and felt more exciting. But at the same time, it did not feel like a complete devaluation was happening of what remained from before. We were still watching, quoting, and making fun of Soviet films, even though everybody was aware that they lost their ideological impact. I think there was some ambiguity in how we related to these different, overlapping worlds. We didn’t fully identify with either side.. I think it made me aware early on that the value of things is not fixed but depends on the system through which they are understood. Perhaps this is connected to my attraction to things that seem somehow misplaced or difficult to value. Sometimes that means embracing the inappropriate and inept. I feel this is central to what I like in art, and I’m drawn to the tension when something is askew."] },
  { q: "I wonder also whether photography became a kind of diary of this coexistence – not necessarily because you were consciously trying to make sense of these disparities, but because photographing was a way of placing your attention on the things around you, giving form to the seeming paradox simply by registering it. When you look at those photographs now, do you feel that they captured something true about what it was like to live inside that particular mixture?",
    a: "Maybe they captured these things. But my interest in working with these photographs in my art is not to use them as documentation. I don’t want to show what it was like back then. I’m more interested in the space between then and now. When I bring an image back, it doesn’t simply belong to the past anymore, but it doesn’t entirely belong to the present either. Or they are at the same time in both temporalities." }],
  },


  {
    name: "Vanessa Beecroft", page: "", color: "#51A9DB", bg: defaultBg, type: "interview",
    image: "images/vanessa-beecroft.png",    
    title: "VB96 (Partenope),",  
    info: "Vanessaa Beecroft, Teatro San Carto",  
    bio: ["Born in Genoa, Haly vanessa beecrott lives and works in Los Angeles. California. her work has been presented internationally since 1993, shaping performance art, the representation of the female body, and sociopolitical discussions of art. Her performances, titled VB followed by a sequential number, span more than three decades and have been presented in many of the world's preeminent museums and major contemporary art venues. They explore tensions between naked and clothed bodies, rules and compulsion, the universal and the particular, and human endurance and submission.",
      "Beecroft has collaborated with fashion brands since the 1990s. Her extensive collaboration with Ye (formerly Kanye West) began in 2008. Her practice has influenced contemporary art and popular culture while maintaining a deep dialogue with art history, philosophy, and politics. Her ephemeral performances extend into drawings, paintings, sculptures, photographs, and videos, forming a unified visual language. The female body and persona are central subjects in Beecroft's work, offering a means to analyze and intervene in the present while bringing Renaissance influences into dialogue with modern forms of representation. ", 
      "Her art is a field of experimentation rooted in history, evolving according to its own rules and taking on existential dimensions as it engages with the world."
    ],    
    interviewer: "Violet Conroy",    
    qa: [{ q: "When did you first realise you wanted to become an artist? As a teenager, what was your relationship with fashion and fashion imagery like?",
    a: [" I do not feel as if I became an artist. I couldn't become anything else, and whenever I came close to becoming something different from that, I felt bad, Fashion was bad and unintellectual. I was keeping it secret, and I tried, in my mind, to nobilitate it by associating it with ideas of aesthetics and culture. The work of photographers and the “pages of the glossies” helped this process mature into a relationship."] },
  { q: "When did you first become interested in the female form? And why does the female body make for a good subject in art?",
    a: "I was born into the female form. As the place of “suffering,” from the Greek “pathos,” I chose it as the only place. It is the origin of all my interests. The moment the body becomes an interesting subject, its objectification happens - it is the moment we lose the true connection to the place. And this ambiguity or gap is where my work resides. " }],
  },

  
  {
    name: "Steve Bishop", page: "150", color: "#2D4996", bg: "#C0C7ED", type: "interview",
    image: "images/steve-bishop.png",    
    title: "Deliquescing,",    
    info: "2018, Installation view, KW Institute of Contemporary Art, Berlin",    
    bio: ["Steve Bishop (1983, Toronto) is an artist living in London. Solo exhibitions include Start Over Every Morning at Daniel Faria Gallery, Toronto, 2025; On The Street Where You Live at Kunsthalle Osnabrück, 2024; All Ages at Carlos Ishikawa, London, 2022; Security at The Douglas Hyde Gallery, Dublin (2021); and Dellquescing at KW Institute for Contemporary Art, Berlin (2018). This year he will present his first museum exhibition at Towada Art Center, Japan."], 
    interviewer: "Charlie Mills",    
    qa: [{ q: "It has been written that your practice consists, ‘in part, in using standardised objects and foregrounding their generic nature.’ Rather than dressing things up, you let the commonness – banality, even – of their anonymous nature come to the fore. It is a principle you enact in gossamer-like, multi-part installations somewhere between half-forgotten memories and stage-sets, and in which material austerity often leads to viewers projecting their own perspectives and feelings into the gaps. There are more well-known projects, such as your breakout show Standard Ballad (Carlos Ishikawa, 2015), a room of previously slept-in beds wired to a synchronised radio soundtrack, all the way to your most recent institutional presentation, On The Street Where You Live (Kunsthalle Osnabrück, 2024), where you rebuilt an entire suburban garage. So, I wanted to start by asking: what do you think about this paradox? Is the sense of an entire world something you’re consciously building toward when you’re stripping things back, or is it more of a by-product – something that becomes visible once the reduction has happened and visitors are engaging with the space?",
    a: ["I think these two things tend to happen at the same time when I’m coming up with ideas. If the idea is good and ultimately successful, then stripping things down tends to also open things up in a wider, more poignant sense. I want to leave room for people to project into it, to occupy it and bring their own baggage. Specifics can be alienating, and part of making these works is choosing what to leave or re-introduce.",
        "With the garage that I built in Kunsthalle Osnabrück, it was received as native to that area of North West Germany. It looked familiar to the audience, something local – when in reality it was based on a garage here in England. I didn’t want it to feel out of place, as if it could be found a few streets away from the Kunsthalle. I was consciously straddling this line between the two locations, to make one garage be a stand-in for different people in different countries."] },
  { q: "Memory is a central concept in your work: its fragility and decay; attempts we make to store, edit and idealise our past; the surrogate place architectural forms and domestic objects take for our interior landscapes. When you’re building one of these environments – such as the suburban garage – are you trying to recreate an actual memory, or something more like the feeling of remembering (and, equally, mis-remembering), stripped of any specific event? Your work definitely has the feeling of containing personal overtures, albeit non-confessional.",
    a: "They are always based on something specific, but I’m just using what I know and am surrounded by, and try to not let my own subjectivity cloud things. Especially when thinking about the audience coming to the work. But that said, these are often just the start of the idea, and then I develop it from there, moving away from any kind of true autobiographical intention. I think all art is autobiographical, but I prioritise the work rather than the truth of it." }],
  },


 
  {
    name: "Ben Schumacher", page: "176", color: "#DB6012", bg: "#e6df64", type: "interview",
    image: "images/ben-schumacher.png",    
    title: "The person I love most is an artist,",    
    info: "2016, Chicago, Piano sonata After a Conversation With Jonathan Gean With Lauren Burns-Coady and Ben Schumacher, 2016, New York.",     // 작품 설명
    bio: ["Ben Schumacher (b. 1985, Kitchener, Canada) studied architecture at the University of Waterloo before working with several architectural practices. He later moved to New York, where he studied Fine Arts. Schumacher's architectural background continues to inform his artistic practice, particularly through his sustained interest in diagrams, notes, and drawings, as well as maquettes, material samples, and diverse forms of visual communication. His work explores the intersection of image, object, and process, drawing on graphic systems, printing, and methods of reproduction to examine how ideas are developed, translated, and communicated. He has exhibited internationally at institutions, galeries, and project spaces including zaza, Milan; Centralbanken, Oslo; Galerie Mazzoli, Berlin; Kammer / Neu Coln, Berlin: Shore Gallery, Vienna; Clementin seedorf, Cologne; Croy Nielsen, Vienna; Bortolami, New York; and Cabinet, London."],
    interviewer: "Horacio Alcolea Crespo",    
    qa: [{ q: "Vanessa Beecroft is one of the rare artists who invented. a new way to make a work of art. Ninety-nine percent of artists are treading ground that's already well established, they are making small innovations, and then there are very rare artists who come up with a whole new concept of how to make a work of art and expand our sense of what a work of art can be. Vanessa Beecroft has done that.",
    a: [
        "That’s a good question. Yeah. I think the musical thing is difficult because it’s something I haven’t really been exposed to. The closest thing I was involved in was probably ‘the testing place’ which was a radio play with live musical accompaniment in the form of interludes. I wrote it with Jonathan Gean, and Mike Pollard.",
        "(It is performed by Ben Schumacher, Jonathan Gean, Mike Pollard, Kate Sansom, and Knud Balandis. The accordion score is Rüdiger Carl’s Einstellungsgespräch. Tisch Nr. 54. Dialog für zwei Akkordeons zum Thema: Das glückliche Ende von Franz Kafka’s “Amerika” (Job Interview. Table No. 54. Dialogue for Two Accordions on the Theme of the Happy Ending of Franz Kafka’s Amerika). The performance also includes versions of Stan Rogers’s “The Jeannie C.,” Heino’s “Maria Linda,” Richard Wagner’s Bridal Chorus, Gordon Lightfoot’s “The Wreck of the Edmund Fitzgerald,” Creedence Clearwater Revival’s “Bad Moon Rising,” and Radiohead’s “Creep.”)",
        "To get to the the social gathering thing. You have your life as an artist and the things that you want to do, but you also have family obligations and other things in the world that require you to be there. I think people who are very intense, and maybe very good artists, are good at shutting all of that out and pushing it away. That gives them more time to work and to be isolated in the studio or whatever. But I’m kind of not like that.   I think knowing yourself is important-knowing what type of person you are and anticipating that. I have a large family, and I always have these events that i have to participate in. So if I can turn those periods of time into something productive, then it works best for me.",
        "And Wolfe Island is one of those places. I’ve been coming here every summer since I was born. The property has been in my family for about 150 years. It was bought for something like 500 bucks, and then it was divided and divided over the years. So I also know that almost everyone here is distantly related to me in some way.   When I was younger, there was a woman here Virg who organized music festivals. I actually painted the first backdrop for the first Wolfe Island Music Festival. Now they’re on their twentieth-something edition, and still doing it. It’s an indie music festival that has had bands like Wolf Parade and other bands in that scene, maybe adjacent to Broken Social Scene.",
        "Eventually, talking with other members from FPBJPC -Peter, Mike, Jonathan, and Nele who had already been to the festival-we thought, “we should just do our own.”   We met this guy from New York, Chris Brown-not the rapper. I already knew him, but he had been coming to the island and eventually moved here permanently. He’s kind of a folk musician, but he does all types of music. He bought this hotel and turned it into a recording studio, where people come to record albums. He also puts on concerts and things like that.   He’s friends with Neil Young’s old guitar tech, a guy named Rocky, who can do basically anything sound-wise. Rocky helped us set up all the sound and the stage in a very short amount of time and helped us get all the gear we needed to host the festival.   Most of the musicians were from New York like Stubborn and Home Blitz, and then there was the Nihilist Spasm Band from London, Ontario.   I think with FPBJPC, our way of working with other people was either with people we already know directly and very closely-peoplewho we’re working with or seeing regularly-or people who are very far outside of that who set a precedent."
      ] },],
  },

  {
    name: "Julia Wachtel", page: "192", color: "#11334A", bg: "#009DC4", type: "interview",
    image: "images/julia-wachtel.png",    
    title: "Julia Watchel's Studio",    
    info: "Photography by Gemmarosa Ryan.",     
    bio: ["Julia Wachtel (0. 1956, New York, NY) lives and works in New York City and Connecticut. Wachtel's oil, acrylic, and silkscreen-on-canvas paintings, which are drawn across the wide expanse of media, explore the impact of our image world. Associated with the Pictures Generation artists who emerged in early-1980's New York, Wachtel's early work mined posters of movie stars, pin-up girls, political figures, and pop music icons, as well as cartoon figures drawn from commercial greeting cards. Her current work primarily explores the vast space of the internet. Wachtel appropriates, juxtaposes, and ultimately distills these images into concentrated paintings, shifting the original logic and proposing an examination. of the emotional, political, and aesthetic conditions of an image dominant world. Selected exhibitions include MoMA, New York; The Whitney Museum of American Art; The Hirshhorn Museum and Sculpture Garden, Washington D.C.; Cleveland Museum of Art; Walker Art Center, Minneapolis; Musee D'Art Moderne et Contemporain (MAMCO), Geneva; Bergen Kunsthalle, Norway; Le Consortium, France; Migros Museum, Zurich; The Institute of Contemporary Art (ICA), London; Zabludowicz, London, Kunsthalle, Bern. Julia's work can be found in institutions such as the MoMA, New York; MOCA, Los Angeles; The Whitney Museum of American Art; The Phillips Collection, D.C.; Cleveland Museum of Art; Brooklyn Museum; The Wadsworth Atheneum, CT, Vanhaerents Art Collection, Brussels; Zabludowicz Collection, London, and the FRAC Normandie, France."],
    interviewer: "David Rhodes",  
    qa: [{ q: "Can we start with the present? Where are you based these days? And, could you describe your working day?",
    a: [
        "I live and work in Connecticut in a semi-rural town, just north of NYC. My studio is in a converted barn next to my house. Very quiet and peaceful with bucolic views out of the windows. I am a morning person, and if my work plan for the day is to paint, as opposed to developing work on the computer, I need to start in the morning. So early rise, coffee, scan and read the paper online and then into the studio by hopefully 9 am at the latest. Once in the studio I almost always play music, so the first choice is choosing what music. Often I stream one of the radio stations I like, as I like to bring the randomness of the play list and the outside world into my studio."] },
  { q: "Because of the internet it’s now possible to be more flexible as an artist about where one lives. To be connected in this way is something that arrived relatively quickly. It’s very interesting to me that when you stream radio stations, the music playing must have a happy randomness to it. In a city like New York, where I know you have lived, images and sounds are still a relentless flux, at turns jarring or stimulating. Both virtual and real, images follow each other in starkly unrelated sequences. Your paintings have been prescient in reflecting just these juxtapositions, though the way in which images are delivered has rapidly evolved from newspaper, magazine and advertisement hoardings to screens, and from benday dots to pixels. You have in the meantime insisted on the hand craft of painting, and do not pursue every possibility of digital technology, instead offering a resistance to this smooth, fast changing surface with humor, irony and visual pleasure. Have digital advances in image production affected your selection or use of images?",
    a: "I’m not sure that digital advances in image production have had a huge impact on image selection, but definitely the speed and volume of image production has. While I have an obvious love of the loud, discordant digital media space, it can lock out a more intimate and human kind of engagement with an object. I’m not saying that it is impossible but it feels to me more like sliding along a glossy surface than a deeper, more penetrating experience. So for me painting provides the possibility for that. Of course I use technology. Most of my paintings have screen printed panels. The imagery is mostly sourced from the internet, and digitally translated through the screen print process. That said all the prints are hand pulled. I don’t use a mechanical squeegee which would ensure a more “perfect” or consistent print. The different pressures of the hands on the squeegee pushing and pulling the ink across the surface of the painting, often results in low level “noise”, that I love and gives it a texture and more intimate feel. And, of course these are paired with at least one hand painted oil panel within each painting. In some kind of almost absurd way I am trying to reflect on the very real, visceral, neurologically charged digital space with ink and oil paint on canvas.." }],
  },


  {
    name: "Myles Starr", page: "218", color: "#3c6239", bg: "#869f78", type: "interview",
    image: "images/myles-starr.png",    
    title: "Starr's Studio",   
    info: "Photography by émergent studio.",   
    bio: ["Myles Starr (b. 1987) is an American artist living and working in New York City. He studied at the Academy of Fine Arts in Vienna from 2015 to 2020 under Heimo Zobernig and is represented by Vin Vin Gallery, Vienna. Starr founded and ran the exhibition project SORT in Vienna (2016-2020) and currently shows other artists' work through Louis Reed, New York (2021-present). His work has been exhibited across Europe, the United States, and Latin America, including at MAK Museum, Vienna. In 2024 he held an Artist in Residence position with IASPIS in Stockholm. Recent exhibitions include I Can't Read at Interrobang, New York (2025)."], 
    interviewer: "Jacksun Bein",    
    qa: [{ q: "I want to start with what you said just before we began recording, about this invigorated urge to make new work.",
    a: [
        "I have no idea where it’s headed next. There’ll be a lot of experimentation, then a little traction, and I’ll probably dig in from there, try to dig myself out, and get lost somewhere in the hole of painting. But I don’t think the format will change. It took me three years to figure out that there’s one format I like to paint in: 62 by 40, or 60 by 42. Nothing smaller holds my way of making a painting. I need space to be rough, to work things out on the canvas. Jana Euler can say, “I want to paint me as a paint tube, and my assistants as brushes, painting a painting in my studio,” and see it all in her head and do it. There’ll be happy accidents, but she’s such a virtuoso that she can just transfer from the mind to the canvas. I don’t have that kind of control, which I think is my luck. I don’t know what’s going to happen. I have to be really open to a happy accident. I don’t ever want to give up on painting, but I also don’t think the answer is simply getting better at making a mimetic gesture."] },
  { q: "That uncertain experience is the most vital, and yet it’s also the thing we’re most inclined to avoid. How did you come to a place of comfort with not knowing what comes next?",
    a: "I think I was doing it before I knew I was. I’d work something to its logical conclusion, and there would always be something leftover. I’d think, “I don’t want to do this anymore.” Then there’d be a bunch of failures. It took me a long time to understand that without the studio in my life, I won’t be happy. I have to keep coming here and figuring out how to do something. In the end, paintings are images. There must be other images left in me. Someone has to fact-check me here, but I think Rimbaud wrote poetry until he was in his early twenties and then he started selling guns. You know, if I thought there was room left to move, maybe I’d do something else. But I still think there’s something left in painting for me." }],
  },
];


function makeLink(i, showPage) {
  var a = artists[i];
  var pageText = "";
  if (showPage && a.page != "") {
    pageText = ' <span class="pg">' + a.page + '</span>';
  }
  return '<a href="#" style="--c:' + a.color + '" onclick="showArtist(' + i + '); return false;">' + a.name + pageText + '</a>';
}

var contentsHTML = "";
var articleHTML = "";
var interviewHTML = "";
var smallHTML = "";

for (var i = 0; i < artists.length; i++) {
  contentsHTML += "<li>" + makeLink(i, true) + "</li>";

  var rightPage = '<span class="pg">' + artists[i].page + '</span>';
  if (artists[i].type == "article") {
    articleHTML += "<li>" + makeLink(i, false) + rightPage + "</li>";
  }
  if (artists[i].type == "interview") {
    interviewHTML += "<li>" + makeLink(i, false) + rightPage + "</li>";
  }
  if (i < 3) {
    smallHTML += "<li>" + makeLink(i, true) + "</li>";
  }
}

document.getElementById("contents").innerHTML = contentsHTML;
document.getElementById("articleList").innerHTML = articleHTML;
document.getElementById("interviewList").innerHTML = interviewHTML;
document.getElementById("issueContents").innerHTML = smallHTML;


function showArtist(i) {
  var a = artists[i];

  document.getElementById("artistName").innerHTML = a.name;
  document.getElementById("artistPage").innerHTML = a.page;


  var img = document.getElementById("artistImg");
  if (a.image == "") {
    img.style.display = "none";
  } else {
    img.style.display = "block";
    img.src = a.image;
  }


  document.getElementById("artistCaption").innerHTML =
    "<em>" + a.title + "</em> " + a.info;


  var textHTML = "";
  for (var n = 0; n < a.bio.length; n++) {
    textHTML += "<p>" + a.bio[n] + "</p>";
  }
  document.getElementById("artistText").innerHTML = textHTML;

  // 제목 글자: label 이 있으면 그걸, 없으면 "Interview by 이름"
  var labelText = "Interview by " + a.interviewer;
  if (a.label) {
    labelText = a.label;
  }
  var words = labelText.split(" ");
  var byHTML = "";
  for (var w = 0; w < words.length; w++) {
    byHTML += "<span>" + words[w] + "</span>";
  }
  // labelTop 이 true 면 bio 위 자리에, 아니면 bio 아래 자리에 넣기 (다른 자리는 비움)
  if (a.labelTop) {
    document.getElementById("artistByTop").innerHTML = byHTML;
    document.getElementById("artistBy").innerHTML = "";
  } else {
    document.getElementById("artistByTop").innerHTML = "";
    document.getElementById("artistBy").innerHTML = byHTML;
  }

  var qaHTML = "";
  var qaList = a.qa || [];     // qa 가 없거나 [] 면 인터뷰 칸이 비어서 아무것도 안 나옴
  for (var k = 0; k < qaList.length; k++) {
    var answers = qaList[k].a;
    if (typeof answers == "string") {  
      answers = [answers];
    }
    var answerHTML = "";
    for (var m = 0; m < answers.length; m++) {
      answerHTML += "<p>" + answers[m] + "</p>";
    }
    qaHTML += '<div class="qa-item"><p class="q">' + qaList[k].q + '</p><div class="a">' + answerHTML + '</div></div>';
  }
  document.getElementById("artistQA").innerHTML = qaHTML;


  document.body.style.setProperty("--bg", a.bg);
  document.body.style.setProperty("--accent", a.color);

  document.getElementById("home").style.display = "none";
  document.getElementById("artist").style.display = "block";
  window.scrollTo(0, 0);
}

function showHome() {
  document.body.style.removeProperty("--bg");
  document.body.style.removeProperty("--accent");
  document.getElementById("artist").style.display = "none";
  document.getElementById("home").style.display = "block";
}


function toggleInfo() {
  var box = document.getElementById("about");
  if (box.hidden == true) {
    box.hidden = false;
  } else {
    box.hidden = true;
  }
}

var titleColors = ["#000000"];                
for (var c = 0; c < artists.length; c++) {
  titleColors.push(artists[c].color);         
}

var colorIndex = 0;                          

function changeTitleColor() {
  colorIndex = colorIndex + 1;
  if (colorIndex >= titleColors.length) {     
    colorIndex = 0;
  }
  document.querySelector(".title").style.color = titleColors[colorIndex];
}

setInterval(changeTitleColor, 3000);     
