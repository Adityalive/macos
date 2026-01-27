import React from "react";

const iconClass =
  "w-10 h-10 flex items-center justify-center rounded-xl " +
  "transition-all duration-200 ease-out origin-bottom " +
  "hover:-translate-y-2 hover:scale-[1.6] active:scale-[1.45] hover:mx-2";

const Dock = ({ windowsState, setWindowsState }) => {
  return (
    <footer
      className="fixed bottom-4 left-1/2 -translate-x-1/2
                 h-16 px-4 bg-gray-900/40 backdrop-blur-xl
                 flex items-end pb-2 gap-2 rounded-2xl border border-white/10 z-50"
    >
      <div
        onClick={() => setWindowsState(state => ({ ...state, github: true }))}
        className={iconClass}
      >
        <img
          src="/doc-icons/github.svg"
          alt="GitHub"
          className="w-8 h-8 object-contain"
          style={{ filter: "invert(100%)" }}
        />
      </div>

      <div
        onClick={() => setWindowsState(state => ({ ...state, cli: true }))}
        className={iconClass}
      >
        <img
          src="/doc-icons/cli.svg"
          alt="CLI"
          className="w-8 h-8 object-contain"
          style={{
            filter:
              "invert(53%) sepia(96%) saturate(432%) hue-rotate(86deg) brightness(95%) contrast(92%)",
          }}
        />
      </div>

      <div
        onClick={() => window.open("https://calendar.google.com/", "_blank")}
        className={iconClass}
      >
        <img
          src="/doc-icons/calender.svg"
          alt="Calendar"
          className="w-8 h-8 object-contain"
          style={{
            filter:
              "invert(45%) sepia(87%) saturate(749%) hue-rotate(190deg) brightness(96%) contrast(92%)",
          }}
        />
      </div>

      <div
        onClick={() =>
          window.open(
            "https://www.linkedin.com/in/aditya-kumar-1902ba365?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
            "_blank"
          )
        }
        className={iconClass}
      >
        <img
          src="/doc-icons/link.svg"
          alt="Links"
          className="w-8 h-8 object-contain"
          style={{
            filter:
              "invert(61%) sepia(69%) saturate(479%) hue-rotate(165deg) brightness(92%) contrast(90%)",
          }}
        />
      </div>

      <div
               onClick={() => window.location.href = "mailto:adityakumar4176o@gmail.com"}
         className={iconClass}
      >
        <img
          src="/doc-icons/mail.svg"
          alt="Mail"
          className="w-8 h-8 object-contain"
          style={{
            filter:
              "invert(38%) sepia(84%) saturate(633%) hue-rotate(337deg) brightness(98%) contrast(96%)",
          }}
        />
      </div>

      <div
        onClick={() => setWindowsState(state => ({ ...state, profile: true }))}
        className={iconClass}
      >
        <img
          src="/doc-icons/note.svg"
          alt="Notes"
          className="w-8 h-8 object-contain"
          style={{
            filter:
              "invert(77%) sepia(75%) saturate(482%) hue-rotate(5deg) brightness(97%) contrast(95%)",
          }}
        />
      </div>

      <div
        onClick={() => setWindowsState(state => ({ ...state, pdf: true }))}
        className={iconClass}
      >
        <img
          src="/doc-icons/pdf.svg"
          alt="PDF"
          className="w-8 h-8 object-contain"
          style={{
            filter:
              "invert(32%) sepia(92%) saturate(644%) hue-rotate(345deg) brightness(97%) contrast(95%)",
          }}
        />
      </div>

      <div
        onClick={() => setWindowsState(state => ({ ...state, spotify: true }))}
        className={iconClass}
      >
        <img
          src="/doc-icons/spotify.svg"
          alt="Spotify"
          className="w-8 h-8 object-contain"
          style={{
            filter:
              "invert(63%) sepia(78%) saturate(417%) hue-rotate(87deg) brightness(92%) contrast(96%)",
          }}
        />
      </div>
    </footer>
  );
};

export default Dock;