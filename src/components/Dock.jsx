import React from "react"

const iconClass =
  "w-10 h-10 flex items-center justify-center rounded-xl " +
  "transition-transform duration-200 ease-out " +
  "hover:-translate-y-1 hover:scale-[1.6] active:scale-[1.45]"

// 🎨 Each icon remembers its own color via filter
const icons = [
  {
    src: "/doc-icons/github.svg",
    alt: "GitHub",
    filter: "invert(100%)",
  },
  {
    src: "/doc-icons/cli.svg",
    alt: "CLI",
    filter:
      "invert(53%) sepia(96%) saturate(432%) hue-rotate(86deg) brightness(95%) contrast(92%)",
  },
  {
    src: "/doc-icons/calender.svg",
    alt: "Calendar",
    filter:
      "invert(45%) sepia(87%) saturate(749%) hue-rotate(190deg) brightness(96%) contrast(92%)",
  },
  {
    src: "/doc-icons/link.svg",
    alt: "Links",
    filter:
      "invert(61%) sepia(69%) saturate(479%) hue-rotate(165deg) brightness(92%) contrast(90%)",
  },
  {
    src: "/doc-icons/mail.svg",
    alt: "Mail",
    filter:
      "invert(38%) sepia(84%) saturate(633%) hue-rotate(337deg) brightness(98%) contrast(96%)",
  },
  {
    src: "/doc-icons/note.svg",
    alt: "Notes",
    filter:
      "invert(77%) sepia(75%) saturate(482%) hue-rotate(5deg) brightness(97%) contrast(95%)",
  },
  {
    src: "/doc-icons/pdf.svg",
    alt: "PDF",
    filter:
      "invert(32%) sepia(92%) saturate(644%) hue-rotate(345deg) brightness(97%) contrast(95%)",
  },
  {
    src: "/doc-icons/spotify.svg",
    alt: "Spotify",
    filter:
      "invert(63%) sepia(78%) saturate(417%) hue-rotate(87deg) brightness(92%) contrast(96%)",
  },
]

const Dock = () => {
  return (
    <footer
      className="fixed bottom-4 left-1/2 -translate-x-1/2
                 h-16 px-4 bg-gray-800/80 backdrop-blur-md
                 flex items-center gap-4 rounded-2xl"
    >
      {icons.map((icon) => (
        <a key={icon.alt} className={iconClass} href="#">
          <img
            src={icon.src}
            alt={icon.alt}
            className="w-6 h-6"
            style={{ filter: icon.filter }}
          />
        </a>
      ))}
    </footer>
  )
}

export default Dock
