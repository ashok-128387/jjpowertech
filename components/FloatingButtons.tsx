'use client';

export default function FloatingButtons() {
  return (
    <div className="fixed right-4 bottom-8 z-50 flex flex-col gap-3">

      {/* WhatsApp */}
      <a
        href="https://wa.me/918660107819"
        target="_blank"
        rel="noopener noreferrer"
        title="Chat on WhatsApp"
        className="group flex items-center justify-center w-13 h-13 rounded-full shadow-lg hover:scale-110 transition-transform"
        style={{ backgroundColor: '#25D366', width: '52px', height: '52px', boxShadow: '0 4px 20px rgba(37,211,102,0.5)' }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="white" width="28" height="28">
          <path d="M16 2C8.268 2 2 8.268 2 16c0 2.492.648 4.832 1.783 6.865L2 30l7.335-1.763A13.94 13.94 0 0 0 16 30c7.732 0 14-6.268 14-14S23.732 2 16 2zm0 25.5a11.44 11.44 0 0 1-5.834-1.594l-.418-.248-4.352 1.047 1.066-4.24-.272-.435A11.46 11.46 0 0 1 4.5 16C4.5 9.596 9.596 4.5 16 4.5S27.5 9.596 27.5 16 22.404 27.5 16 27.5zm6.29-8.61c-.344-.172-2.036-1.004-2.352-1.118-.316-.115-.546-.172-.776.172-.23.344-.89 1.118-1.09 1.348-.2.23-.4.258-.744.086-.344-.172-1.452-.535-2.766-1.707-1.022-.912-1.712-2.038-1.912-2.382-.2-.344-.021-.53.15-.701.155-.154.344-.402.516-.603.172-.2.23-.344.344-.574.115-.23.058-.43-.029-.603-.086-.172-.776-1.87-1.063-2.562-.28-.672-.564-.58-.776-.59l-.66-.011c-.23 0-.603.086-.918.43-.316.344-1.205 1.177-1.205 2.87s1.233 3.33 1.405 3.56c.172.23 2.428 3.71 5.882 5.203.822.355 1.464.567 1.964.726.825.263 1.576.226 2.17.137.662-.099 2.036-.832 2.323-1.635.287-.803.287-1.491.2-1.635-.086-.143-.316-.23-.66-.402z" />
        </svg>
      </a>

      {/* Call */}
      <a
        href="tel:+918660107819"
        title="Call Us"
        className="flex items-center justify-center rounded-full shadow-lg hover:scale-110 transition-transform"
        style={{ backgroundColor: '#002290', width: '52px', height: '52px', boxShadow: '0 4px 20px rgba(0,34,144,0.5)' }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" width="24" height="24">
          <path d="M6.62 10.79a15.053 15.053 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" />
        </svg>
      </a>

    </div>
  );
}
