import { Button } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

import { siteConfig } from '../config/siteConfig';

export default function Hero() {
  const { hero, brand } = siteConfig;

  return (
    <section
      className="relative flex min-h-[calc(100vh-96px)] items-center overflow-hidden bg-cover bg-center px-5 py-20"
      style={{ backgroundImage: `url('${hero.backgroundImage}')` }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-white via-white/88 to-white/32"></div>
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-gray-50 to-transparent"></div>

      <div className="relative z-10 w-full mx-auto max-w-7xl">
        <div className="w-full">
          
          {/* BLOQUE SUPERIOR: Textos centrados en la página */}
          <div className="flex flex-col items-center text-center mx-auto max-w-4xl">
            <h1 className="mb-5 text-4xl font-black leading-none tracking-tight text-primary-main md:text-7xl lg:text-7.5xl">
              {hero.title.toUpperCase()}
            </h1>

            <h2 className="mb-6 max-w-2xl text-2xl font-bold leading-tight text-secondary-main md:text-2xl">
              {hero.subtitle}
            </h2>

            <p className="mb-10 max-w-2xl text-lg leading-relaxed text-gray-700 whitespace-pre-line md:text-xl">
              {hero.description}
            </p>
          </div>

          {/* BLOQUE INFERIOR: Botón y tarjetas alineados a la izquierda */}
          <div className="flex flex-col items-start max-w-3xl">
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                component="a"
                href={hero.ctaLink}
                variant="contained"
                size="large"
                startIcon={<CalendarMonthIcon />}
                sx={{ px: 5, py: 1.7, boxShadow: 3, '&:hover': { bgcolor: 'secondary.main', color: 'primary.main', boxShadow: 6 } }}
              >
                {hero.ctaText}
              </Button>
            </div>

            <ul className="grid w-full grid-cols-1 gap-3 mt-8 sm:grid-cols-3">
              {hero.bullets.map((bullet) => (
                <li key={bullet} className="flex items-center gap-2 px-4 py-3 text-sm font-bold text-gray-700 bg-white border border-gray-100 rounded-lg shadow-sm">
                  <CheckCircleIcon sx={{ color: 'primary.main', fontSize: 20 }} />
                  <span>{bullet.replace('✔️ ', '')}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}