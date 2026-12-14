import React from 'react'
import { useReducedMotion, type Variants } from 'framer-motion'
import { MessageCircle, ShieldCheck } from 'lucide-react'
import * as S from './styles'
import HeroImage from '../../../assets/images/heroImage2.jpeg'

/* ------------------------------------------------------------------ */
/* CONFIGURAÇÕES: troque os valores marcados antes de publicar         */
/* ------------------------------------------------------------------ */

// Número do CRP (obrigatório em divulgação). Ex.: 'CRP 15/12345'
const CRP = 'CRP 15/1563'

// ID/rótulo da conversão do Google Ads (Metas > Conversões > Detalhes da tag)
// Formato: 'AW-123456789/AbCdEfGhIjKlMnOp'
const GOOGLE_ADS_CONVERSION = 'AW-18509326460/TrlBCJibn58dEPzQ9_lE'

const WHATSAPP_URL =
  'https://wa.me/5582993947572?text=' +
  encodeURIComponent(
    'Olá, Ticiana! Vi seu site e gostaria de agendar uma sessão de terapia online.'
  )

type GtagFn = (...args: unknown[]) => void

/**
 * Registra a conversão sem bloquear a navegação.
 * O link abre normalmente em nova aba (sem preventDefault), o que evita
 * bloqueio de pop-up no Safari/iOS. O evento é enviado via beacon, que
 * continua mesmo se a página perder o foco.
 */
const trackWhatsAppClick = () => {
  try {
    const gtag = (window as Window & { gtag?: GtagFn }).gtag

    if (typeof gtag === 'function') {
      gtag('event', 'conversion', {
        send_to: GOOGLE_ADS_CONVERSION,
        transport_type: 'beacon',
      })
    }
  } catch {
    // Nunca deixar o rastreamento quebrar o clique do usuário.
  }
}

export const Hero: React.FC = () => {
  const reduceMotion = useReducedMotion()

  const container: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.08,
      },
    },
  }

  const item: Variants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 16 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  }

  return (
    <S.HeroSection id="inicio" aria-labelledby="hero-title">
      <div className="container">
        <S.HeroContent>
          <S.HeroText variants={container} initial="hidden" animate="show">
            <S.Eyebrow variants={item}>
              Ticiana Moura · Psicóloga Clínica · {CRP}
            </S.Eyebrow>

            <S.HeroTitle id="hero-title" variants={item}>
              Terapia online com psicóloga: você não precisa{' '}
              <span>enfrentar isso sozinho(a)</span>.
            </S.HeroTitle>

            <S.HeroDescription variants={item}>
              Psicoterapia online para todo o Brasil, com escuta ética e
              acolhedora, para quem busca um acompanhamento seguro, sério e
              livre de julgamentos. Atendimento presencial também disponível
              em Maceió.
            </S.HeroDescription>

            <S.HeroActions variants={item}>
              <S.HeroButton
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={trackWhatsAppClick}
              >
                <MessageCircle size={20} aria-hidden="true" />
                Agendar terapia online pelo WhatsApp
              </S.HeroButton>

              <S.TrustHint>
                <ShieldCheck size={16} aria-hidden="true" />
                Atendimento seguro e sigiloso.
              </S.TrustHint>
            </S.HeroActions>
          </S.HeroText>

          <S.Visual
            initial={{
              opacity: 0,
              y: reduceMotion ? 0 : 20,
            }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: reduceMotion ? 0 : 0.15,
              ease: 'easeOut',
            }}
          >
            <S.ImageFrame>
              <img
                src={HeroImage}
                alt="Psicóloga Ticiana Moura, terapia online e presencial em Maceió"
                title="Ticiana Moura | Psicóloga Clínica"
                fetchPriority="high"
                decoding="async"
                width="460"
                height="575"
              />
            </S.ImageFrame>
          </S.Visual>
        </S.HeroContent>
      </div>

      {/* Botão flutuante de WhatsApp (aparece só no mobile/tablet) */}
      <S.FloatingWhatsApp
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Agendar terapia online pelo WhatsApp"
        onClick={trackWhatsAppClick}
      >
        <MessageCircle size={26} aria-hidden="true" />
      </S.FloatingWhatsApp>
    </S.HeroSection>
  )
}

export default Hero