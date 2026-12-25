import { contact } from "@/lib/site-data";

const whatsappHref = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
  "Hi Promotion Hub, I'd like to know more about your social media packages.",
)}`;

/** Floating WhatsApp button merging a speech-bubble silhouette with Promotion Hub's curved arrow. */
export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Promotion Hub on WhatsApp"
      title="Chat with Promotion Hub on WhatsApp"
      className="fixed right-5 bottom-5 z-50 flex size-14 items-center justify-center rounded-full drop-shadow-[0_10px_24px_rgba(0,0,0,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden active:scale-95 sm:right-7 sm:bottom-7 sm:size-15"
    >
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="size-full"
        aria-hidden="true"
      >
        {/* WhatsApp-style speech bubble in Promotion Hub sun yellow */}
        <path
          d="M32 5C17.088 5 5 16.864 5 31.5c0 5.41 1.65 10.442 4.483 14.635L6.2 57.5l11.86-3.11A27.26 27.26 0 0 0 32 58c14.912 0 27-11.864 27-26.5S46.912 5 32 5Z"
          fill="#FFDC00"
          stroke="#1C1917"
          strokeOpacity="0.16"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />

        {/* Subtle dark shadow behind the curved arrow */}
        <path
          d="M15.5 44.5c7.8-2.6 15.6-8.4 18.8-14.4 1.1-2.1.3-4.2-1.8-5.7l-3.7-2.6c-1.5-1.1-.9-3.4.9-3.7l15.6-2.2c1.8-.3 3.4 1 3.6 2.8l1.6 15.4c.2 1.8-2 2.9-3.4 1.7l-3.4-2.9c-1.7-1.4-4.1-1-5.5.7-5.5 6.8-13.5 11.2-22.7 10.9Z"
          fill="#3B3A36"
          transform="translate(1.4 1.6)"
        />

        {/* Promotion Hub curved white arrow */}
        <path
          d="M15.5 44.5c7.8-2.6 15.6-8.4 18.8-14.4 1.1-2.1.3-4.2-1.8-5.7l-3.7-2.6c-1.5-1.1-.9-3.4.9-3.7l15.6-2.2c1.8-.3 3.4 1 3.6 2.8l1.6 15.4c.2 1.8-2 2.9-3.4 1.7l-3.4-2.9c-1.7-1.4-4.1-1-5.5.7-5.5 6.8-13.5 11.2-22.7 10.9Z"
          fill="#FFFFFF"
        />
      </svg>
    </a>
  );
}
