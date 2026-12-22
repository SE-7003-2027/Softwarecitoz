import chaosLogo from '../../assets/chaos-logo.svg'
import bandaSuperiorVioleta from '../../assets/banda-superior-violeta.svg'
import bandaDerecha from '../../assets/banda-derecha.svg'
import contornoExteriorDerecho from '../../assets/contorno-exterior-derecho.svg'

/**
 * Layout de las pantallas de autenticación.
 * @param {Object} props
 * @param {import('react').ReactNode} Formulario mostrado en la columna derecha.
 * @returns {JSX.Element}
 */
export default function AuthLayout({ children }) {
  return (
    <div className="relative w-full min-h-screen bg-[var(--neutral-300)] text-[var(--purple-600)] overflow-x-hidden">
      <div className="relative w-full min-h-screen lg:h-[1024px] overflow-hidden">

        <img
          src={bandaSuperiorVioleta}
          alt=""
          className="hidden lg:block absolute left-[80px] top-[56px] w-[281px] h-[182px] pointer-events-none select-none z-0"
        />

        <img
          src={bandaDerecha}
          alt=""
          className="hidden lg:block absolute right-0 top-0 h-[1024px] w-auto max-w-none pointer-events-none select-none z-[6]"
        />
        <img
          src={contornoExteriorDerecho}
          alt=""
          className="hidden lg:block absolute right-0 top-[310px] w-[289px] h-auto pointer-events-none select-none z-[7]"
        />

        <svg
          className="hidden lg:block absolute left-0 top-[24px] w-[32px] h-[33px] pointer-events-none z-[5]"
          viewBox="0 0 32 33"
          fill="none"
        >
          <line x1="0" y1="0" x2="32" y2="32" stroke="var(--neutral-500)" strokeWidth="1.2" />
        </svg>

        {/* Se extiende bajo la banda azul derecha. */}
        <div className="hidden lg:block absolute left-[32px] right-[20px] top-[56px] h-0 border-t border-[var(--neutral-500)] pointer-events-none z-[5]" />
        
        {/* `right-[481px]`: termina donde toca la figura azul derecha. */}
        <div className="hidden lg:block absolute left-[80px] right-[481px] bottom-[56px] h-0 border-t border-[var(--neutral-500)] pointer-events-none z-[5]" />

        <div className="hidden lg:block absolute left-[80px] top-[56px] bottom-0 w-0 border-l border-[var(--neutral-500)] pointer-events-none z-[5]" />

        <div className="hidden lg:block absolute left-[777px] top-[108px] bottom-[56px] w-0 border-l border-[var(--neutral-500)] pointer-events-none z-[5]" />

        <div className="hidden lg:block absolute left-[836px] top-[56px] bottom-[110px] w-0 border-l border-[var(--neutral-500)] pointer-events-none z-[5]" />

        <svg
          className="hidden lg:block absolute left-[726px] top-[56px] w-[52px] h-[53px] pointer-events-none z-[5]"
          viewBox="0 0 52 53"
          fill="none"
        >
          <line x1="0" y1="0" x2="51" y2="52" stroke="var(--neutral-500)" strokeWidth="1.2" />
        </svg>

        <svg
          className="hidden lg:block absolute left-[836px] bottom-[56px] w-[53px] h-[54px] pointer-events-none z-[5]"
          viewBox="0 0 53 54"
          fill="none"
        >
          <line x1="0" y1="0" x2="52" y2="53" stroke="var(--neutral-500)" strokeWidth="1.2" />
        </svg>

        <div
          className="hidden lg:block absolute left-[80px] top-[640px] w-[275px] h-[160px] border border-dashed border-[var(--blue-600)] pointer-events-none z-[5]"
          style={{ borderWidth: '1.5px', borderDasharray: '4 4' }}
        />

        <svg
          className="hidden lg:block absolute left-[80px] bottom-[56px] pointer-events-none z-[5]"
          style={{ width: '697px', height: '215px' }}
          viewBox="0 0 697 215"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M475 152 L475 34 L506 2 L697 2"
            stroke="var(--neutral-500)"
            strokeWidth="1.2"
            fill="none"
          />

          <line x1="0" y1="152" x2="697" y2="152" stroke="var(--neutral-500)" strokeWidth="1.2" />

          <line x1="0" y1="184" x2="132" y2="184" stroke="var(--neutral-500)" strokeWidth="1.2" />
          <line x1="565" y1="184" x2="697" y2="184" stroke="var(--neutral-500)" strokeWidth="1.2" />

          {[96, 108, 120, 132].map((x) => (
            <line key={`l-${x}`} x1={x} y1="152" x2={x} y2="215" stroke="var(--neutral-500)" strokeWidth="1.2" />
          ))}

          {[565, 577, 589, 601].map((x) => (
            <line key={`r-${x}`} x1={x} y1="152" x2={x} y2="215" stroke="var(--neutral-500)" strokeWidth="1.2" />
          ))}
        </svg>

        <div className="hidden lg:block w-full h-[1024px] px-[80px] py-[56px] relative z-10">
          <div className="absolute left-[220px] top-[235px]">
            <img src={chaosLogo} alt="CHAOS" className="w-[380px] xl:w-[412px] h-auto select-none" />
          </div>

          <div className="absolute left-[255px] top-[445px] max-w-[360px]">
            <h1 className="font-['Audiowide'] text-[32px] xl:text-[36px] leading-[1.15] text-[var(--magenta-500)]">
              Tu próxima gran partida comienza aquí.
            </h1>
          </div>

          <div className="absolute left-[80px] top-[640px] w-[275px] h-[160px] flex items-center justify-center p-6 text-center">
            <h2 className="font-['Audiowide'] text-[15px] xl:text-[16px] leading-[1.4] text-[var(--purple-600)]">
              El caos es mejor cuando<br />
              se juega en equipo.
            </h2>
          </div>

          <div className="absolute left-[836px] right-[140px] top-[56px] bottom-[56px] flex items-center justify-center">
            <div className="w-full max-w-[440px] px-6">
              {children}
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}